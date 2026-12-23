import { cn } from '@/lib/utils'

// The frame of every drawing. It scales what it holds to its own width, so a drawing keeps its proportions on a phone.
export function Scene({
  className,
  flush = false,
  children,
}: {
  className?: string
  // Drops the frame where a card already draws one.
  flush?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      aria-hidden="true"
      data-nosnippet
      className={cn(
        '@container flex h-80 w-full items-center justify-center overflow-clip scene-backdrop text-sm text-card-foreground lining-nums',
        !flush && 'rounded-2xl border',
        className,
      )}
    >
      <div className="shrink-0 @max-sm:scale-90 @max-xs:scale-75">{children}</div>
    </div>
  )
}

export function SceneCard({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('rounded-2xl border bg-card scene-lift', className)} {...props} />
}

// Bars of a recording; those from `played` on wait at a third of the ink.
export function Waveform({
  levels,
  played = levels.length,
  className,
}: {
  levels: number[]
  played?: number
  className?: string
}) {
  const height = Math.max(...levels)
  return (
    <svg
      viewBox={`0 0 ${levels.length * 5 - 2} ${height}`}
      className={cn('shrink-0 scene-ink', className)}
      fill="currentColor"
    >
      {levels.map((level, index) => (
        <rect
          key={`${index * 5}`}
          x={index * 5}
          y={(height - level) / 2}
          width="3"
          height={level}
          rx="1.5"
          opacity={index < played ? 1 : 0.3}
        />
      ))}
    </svg>
  )
}
