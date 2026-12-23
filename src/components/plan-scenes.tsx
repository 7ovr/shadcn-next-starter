import { BellIcon, Building2Icon, CircleCheckIcon, FlagIcon } from 'lucide-react'

import { GermanyFlag, UnitedKingdomFlag, UnitedStatesFlag, WylamMark } from '@/components/icons'
import { Status } from '@/components/status'
import { cn } from '@/lib/utils'

export function StarterScene() {
  return (
    <div className="relative h-41 w-66">
      <Receipt
        number="Invoice 041"
        lines={[
          { label: 'Discovery Day', amount: '$900.00' },
          { label: 'Site Map', amount: '$300.00' },
        ]}
        total="$1,200.00"
        className="absolute top-1 left-1 w-44"
      />
      <span className="absolute top-1/2 right-0 -translate-y-1/2 -rotate-12 rounded-xl bg-card scene-lift">
        <Status edge tone="success" className="flex-col items-center rounded-xl px-3 py-1">
          <span className="flex items-center gap-1 font-heading text-base font-bold tracking-wider">
            <CircleCheckIcon className="size-4" />
            Paid
          </span>
          <span className="text-xs font-medium whitespace-nowrap tabular-nums">January 14</span>
        </Status>
      </span>
    </div>
  )
}

export function StudioScene() {
  return (
    <div className="relative h-34 w-52">
      <Receipt number="Invoice 042" total="$2,400.00" className="absolute top-5 left-0 w-48">
        <p className="mt-1 flex items-center gap-1.5 text-xs whitespace-nowrap text-muted-foreground">
          <FlagIcon className="size-3.5 shrink-0 scene-ink" />
          <span>
            For <span className="font-medium text-foreground">Milestone 2</span>
          </span>
        </p>
      </Receipt>
      <span className="absolute top-0 right-0 flex h-7 rotate-3 items-center gap-1.5 rounded-4xl border bg-card px-2.5 text-xs font-medium whitespace-nowrap shadow-xs">
        <Status tone="warning">
          <BellIcon className="size-3.5" />
        </Status>
        Reminder Sent
      </span>
    </div>
  )
}

const COMPANIES = [
  { name: 'Craster Ltd', Flag: UnitedKingdomFlag },
  { name: 'Craster GmbH', Flag: GermanyFlag },
  { name: 'Craster Inc', Flag: UnitedStatesFlag },
]

export function HouseScene() {
  return (
    <div className="flex items-center pr-16">
      <div className="relative w-39">
        <div className="flex flex-col gap-2">
          {COMPANIES.map(({ name, Flag }, index) => (
            <span
              key={name}
              className={cn(
                'flex h-7 w-30 items-center gap-1.5 rounded-lg border bg-card px-2 text-xs font-medium whitespace-nowrap shadow-xs',
                index !== 1 && 'ml-2.5',
              )}
            >
              <Flag className="size-3.5 shrink-0 rounded-full" />
              {name}
            </span>
          ))}
        </div>
        {/* 28px rows with 8px gaps: the wires leave each row's middle and meet at the hub. */}
        <svg
          viewBox="0 0 26 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="absolute top-0 right-0 h-25 w-6.5 overflow-visible scene-ink"
        >
          <path d="M0 14C16 14 8 42 26 42M-10 50H26M0 86C16 86 8 58 26 58" />
        </svg>
      </div>
      <div className="relative">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground scene-hub">
          <Building2Icon className="size-4.5" />
        </span>
        <span className="absolute top-full left-0 mt-2.5 flex h-7 items-center gap-1.5 rounded-4xl border bg-card px-2.5 text-xs font-medium whitespace-nowrap shadow-xs">
          <Status tone="success">
            <CircleCheckIcon className="size-3.5" />
          </Status>
          One Account
        </span>
      </div>
    </div>
  )
}

function Receipt({
  number,
  lines,
  total,
  className,
  children,
}: {
  number: string
  lines?: { label: string; amount: string }[]
  total: string
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div className={cn('-rotate-2 scene-drop', className)}>
      <div className="rounded-t-xl border border-b-0 bg-card px-3 pt-3 pb-2.5">
        <div className="flex items-center gap-2">
          <WylamMark className="size-7 shrink-0 rounded-md" />
          <div className="text-xs leading-tight">
            <p className="font-heading font-semibold">{number}</p>
            <p className="text-muted-foreground">
              To <span className="font-medium text-foreground">Byrness House</span>
            </p>
          </div>
        </div>
        {lines && (
          <div className="mt-2.5 space-y-1 border-t pt-2.5 text-xs">
            {lines.map((line) => (
              <p key={line.label} className="flex justify-between gap-2">
                <span className="text-muted-foreground">{line.label}</span>
                <span className="font-medium tabular-nums">{line.amount}</span>
              </p>
            ))}
          </div>
        )}
        <p className="mt-2.5 flex items-baseline justify-between gap-2 border-t pt-2">
          <span className="text-xs font-medium">Total</span>
          <span className="font-heading text-sm font-semibold tabular-nums">{total}</span>
        </p>
        {children}
      </div>
      <TornEdge />
    </div>
  )
}

function TornEdge() {
  const zigzag = Array.from(
    { length: 12 },
    (_, tooth) => `L${tooth * 20 + 10} 8 L${tooth * 20 + 20} 0`,
  ).join(' ')

  return (
    <svg viewBox="0 0 240 9" preserveAspectRatio="none" className="-mt-px block h-2 w-full">
      <path d={`M0 0 ${zigzag} Z`} className="fill-card" />
      <path
        d={`M0 0 ${zigzag}`}
        fill="none"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
        className="stroke-border"
      />
    </svg>
  )
}
