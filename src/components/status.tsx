import { CheckIcon, StarIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

export type Tone = 'success' | 'info' | 'warning'

// shadcn has no tokens for these three, and a preset would never restyle ours, so they are fixed here once.
const TEXT = {
  success: 'text-emerald-800 dark:text-emerald-400',
  info: 'text-sky-800 dark:text-sky-400',
  warning: 'text-amber-800 dark:text-amber-400',
} satisfies Record<Tone, string>

const SOFT = {
  success: 'bg-emerald-800/10 dark:bg-emerald-400/10',
  info: 'bg-sky-800/10 dark:bg-sky-400/10',
  warning: 'bg-amber-800/10 dark:bg-amber-400/10',
} satisfies Record<Tone, string>

const EDGE = {
  success: 'border border-emerald-800/30 dark:border-emerald-400/30',
  info: 'border border-sky-800/30 dark:border-sky-400/30',
  warning: 'border border-amber-800/30 dark:border-amber-400/30',
} satisfies Record<Tone, string>

// Green for approved and paid, blue for on its way, amber for a nudge. soft fills it and edge outlines it.
export function Status({
  tone,
  soft = false,
  edge = false,
  className,
  ...props
}: React.ComponentProps<'span'> & { tone: Tone; soft?: boolean; edge?: boolean }) {
  return (
    <span
      className={cn('inline-flex', TEXT[tone], soft && SOFT[tone], edge && EDGE[tone], className)}
      {...props}
    />
  )
}

// Brighter than amber text may be, because the number beside it carries the meaning.
export function RatingStar() {
  return (
    <StarIcon
      aria-hidden="true"
      className="size-4 fill-current text-amber-500 dark:text-amber-400"
    />
  )
}

// The green seal of something the client said yes to.
export function ApprovedSeal({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'grid size-6.5 place-items-center rounded-full bg-linear-to-b from-emerald-500 to-emerald-700 text-white shadow-md inset-shadow-2xs inset-shadow-white/40',
        className,
      )}
    >
      <CheckIcon className="size-4 stroke-3" />
    </span>
  )
}
