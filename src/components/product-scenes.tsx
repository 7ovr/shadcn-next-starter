import { BellIcon, CheckIcon, CircleCheckIcon } from 'lucide-react'

import { type BrandMark, GithubMark, LinearMark, MalhamMark, SlackMark } from '@/components/icons'
import { Status } from '@/components/status'
import { cn } from '@/lib/utils'

function SceneFrame({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-24 items-center justify-center rounded-lg border scene-backdrop text-xs font-medium whitespace-nowrap text-foreground"
    >
      {children}
    </span>
  )
}

export function BoardsScene() {
  return (
    <SceneFrame>
      <span className="relative flex w-56 flex-col gap-1.5 rounded-md border bg-card px-2 py-1.5 scene-lift">
        <Status soft tone="success" className="h-4.5 w-20 items-center gap-1 rounded-sm px-1.5">
          <CheckIcon className="size-3" />
          Design
        </Status>
        <span className="ml-10 flex h-4.5 w-28 items-center rounded-sm bg-primary px-1.5 text-primary-foreground">
          Booking
        </span>
        <span className="ml-32 flex h-4.5 w-20 items-center rounded-sm border border-dashed px-1.5 text-muted-foreground">
          Gift Cards
        </span>
        <span className="absolute inset-y-1 left-30 flex -translate-x-1/2 flex-col items-center scene-ink">
          <span className="size-1.5 rounded-full bg-current ring-2 ring-card" />
          <span className="w-0.5 flex-1 bg-current ring-1 ring-card" />
        </span>
      </span>
    </SceneFrame>
  )
}

export function ApprovalsScene() {
  return (
    <SceneFrame>
      <span className="flex w-24 flex-col gap-1 rounded-md border bg-card p-2 scene-lift">
        <Status tone="success" className="items-center gap-1">
          <CircleCheckIcon className="size-3.5" />
          Approved
        </Status>
        <span className="font-heading text-sm font-semibold">Milestone 2</span>
      </span>
      <span className="w-4 border-t-2 border-primary" />
      <span className="flex h-8 items-center gap-1.5 rounded-md border bg-card px-2.5 text-muted-foreground shadow-xs">
        <Status tone="info">
          <BellIcon className="size-3.5" />
        </Status>
        Signe Signed Off
      </span>
    </SceneFrame>
  )
}

export function ChangesScene() {
  return (
    <SceneFrame>
      <span className="flex flex-col gap-1.5">
        <Request price="$540" title="Late Checkout" leading />
        <Request price="$180" title="Map On Contact" />
      </span>
    </SceneFrame>
  )
}

function Request({
  price,
  title,
  leading = false,
}: {
  price: string
  title: string
  leading?: boolean
}) {
  return (
    <span
      className={cn(
        'flex h-8 items-center gap-2 rounded-md border bg-card pr-3 pl-1',
        leading ? 'mr-8 scene-lift' : 'ml-8 shadow-xs',
      )}
    >
      <span
        className={cn(
          'flex h-6 items-center rounded-sm px-1.5 font-semibold tabular-nums',
          leading ? 'bg-primary text-primary-foreground' : 'bg-muted',
        )}
      >
        {price}
      </span>
      {title}
    </span>
  )
}

export function IntegrationsScene() {
  return (
    <SceneFrame>
      <span className="flex flex-col gap-1">
        <ToolChip label="GitHub" Mark={GithubMark} />
        <ToolChip label="Slack" Mark={SlackMark} />
        <ToolChip label="Linear" Mark={LinearMark} />
      </span>
      {/* 24px chips with 4px gaps: each wire leaves a chip's middle and meets at the mark. */}
      <span className="h-20 w-8 scene-ink">
        <svg
          viewBox="0 0 32 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="size-full"
        >
          <path d="M0 12C20 12 12 40 32 40M0 40H32M0 68C20 68 12 40 32 40" />
        </svg>
      </span>
      <span className="flex size-9 items-center justify-center rounded-lg bg-card scene-hub">
        <MalhamMark className="size-7 rounded-md" />
      </span>
    </SceneFrame>
  )
}

function ToolChip({ label, Mark }: { label: string; Mark: BrandMark }) {
  return (
    <span className="flex h-6 items-center gap-1.5 rounded-md border bg-card px-2 shadow-xs">
      <Mark className="size-3 shrink-0" />
      {label}
    </span>
  )
}
