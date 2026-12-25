import { NfcIcon } from 'lucide-react'

import { CardChip } from '@/components/icons'
import { PersonPhoto } from '@/components/person-photo'
import { ApprovedSeal } from '@/components/status'
import { people } from '@/content/people'
import { cn } from '@/lib/utils'

// Small objects from one project around the headline; a narrow screen keeps the signed page, the invoice and the card.
export function HeroScene() {
  return (
    <div
      aria-hidden="true"
      data-nosnippet
      className="pointer-events-none relative mt-10 h-32 w-full max-w-84 text-left text-sm text-card-foreground lining-nums xl:absolute xl:inset-0 xl:mt-0 xl:h-auto xl:w-auto xl:max-w-none"
    >
      <Floating className="-top-1 left-30 drift-12 max-xl:hidden" tilt="-rotate-9">
        <Board />
      </Floating>
      <Floating className="top-37 left-5 drift-28 max-xl:hidden" tilt="-rotate-3">
        <div className="relative w-fit">
          <PersonPhoto person={people.milan} className="size-14 rounded-full scene-paper p-1" />
          <ApprovedSeal className="absolute -right-1 -bottom-1" />
        </div>
      </Floating>
      <Floating className="top-1 left-3 drift-16 xl:top-68 xl:left-26" tilt="-rotate-6 xl:rotate-7">
        <SignedPage />
      </Floating>
      <Floating className="-top-2 right-32 drift-20 max-xl:hidden" tilt="rotate-8">
        <CalendarPage />
      </Floating>
      <Floating
        className="top-0 left-1/2 z-10 drift-12 max-xl:-translate-x-1/2 xl:top-29 xl:right-4 xl:left-auto"
        tilt="rotate-3 xl:rotate-9"
      >
        <PaidInvoice />
      </Floating>
      <Floating
        className="top-8 right-0 drift-24 xl:top-76 xl:right-28"
        tilt="rotate-6 xl:-rotate-8"
      >
        <BankCard />
      </Floating>
    </div>
  )
}

// The outer box drifts with the scroll and the object inside it rises in once, so the two moves never fight.
function Floating({
  className,
  tilt,
  children,
}: {
  className: string
  tilt: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('absolute', className)}>
      <div className="animate-rise-fade delay-300 motion-reduce:animate-none">
        <div className={tilt}>{children}</div>
      </div>
    </div>
  )
}

function Board() {
  return (
    <div className="grid h-20.5 w-28 grid-cols-3 gap-1.5 rounded-2xl scene-paper p-2.5">
      <div className="space-y-1.5">
        <Note className="h-6.5" />
        <Note className="h-4" />
      </div>
      <div className="space-y-1.5">
        <Note className="h-4" />
        <div className="h-6 rounded-md scene-solid" />
      </div>
      <Note className="h-8.5" />
    </div>
  )
}

function Note({ className }: { className: string }) {
  return <div className={cn('rounded-md bg-foreground/10', className)} />
}

function Line({ className }: { className?: string }) {
  return <div className={cn('h-0.75 rounded-full bg-foreground/15', className)} />
}

function SignedPage() {
  return (
    <div className="relative h-27 w-22 space-y-1.75 rounded-xl scene-paper p-3">
      <div className="h-1 w-1/2 rounded-full bg-foreground" />
      <Line />
      <Line className="w-7/8" />
      <Line className="w-2/3" />
      <svg
        viewBox="0 0 62 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="mt-2.5 w-full"
      >
        <path d="M2 21C9 4 15 2 14 10S7 27 12 22 20 9 22 12s-4 10 0 9 6-9 8-8-2 8 2 7 5-6 8-6 1 6 5 5 8-4 15-6" />
      </svg>
      <ApprovedSeal className="absolute -right-2 -bottom-2" />
    </div>
  )
}

function CalendarPage() {
  return (
    <div className="h-20.5 w-19 overflow-hidden rounded-2xl scene-paper text-center">
      <p className="bg-primary text-xs leading-5.5 font-semibold tracking-widest text-primary-foreground uppercase">
        Jan
      </p>
      <p className="font-heading text-4xl leading-14 font-semibold tracking-tighter">14</p>
    </div>
  )
}

// 92 by 118 with rounded shoulders; every tooth of the torn edge is 10 wide.
const TORN = `M1 11Q1 1 11 1H81Q91 1 91 11V113${Array.from(
  { length: 9 },
  (_, tooth) => `L${86 - tooth * 10} 117L${81 - tooth * 10} 113`,
).join('')}Z`

function PaidInvoice() {
  return (
    <div className="relative h-29.5 w-23 scene-drop">
      <svg
        viewBox="0 0 92 118"
        className="absolute inset-0 size-full fill-card stroke-foreground/15"
      >
        <path d={TORN} />
      </svg>
      <div className="relative space-y-1.75 p-3">
        <p className="text-xs leading-4 font-medium whitespace-nowrap text-muted-foreground">
          Invoice 041
        </p>
        <Line />
        <Line className="w-3/4" />
        <Line className="w-7/8" />
        <p className="border-t border-dashed pt-2 font-heading text-lg leading-5 font-semibold tracking-tight">
          $1,200
        </p>
      </div>
      <ApprovedSeal className="absolute -top-2 -right-2" />
    </div>
  )
}

function BankCard() {
  return (
    <div className="flex h-18 w-28 flex-col justify-between rounded-xl scene-solid px-3 py-2.5">
      <div className="flex items-center justify-between">
        <CardChip className="h-3.5 w-4.5" />
        <NfcIcon className="size-4" />
      </div>
      <p className="text-xs leading-none tracking-wider opacity-80">•••• 4021</p>
    </div>
  )
}
