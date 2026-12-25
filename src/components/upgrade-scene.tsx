import { CircleCheckIcon } from 'lucide-react'

import { MalhamMark } from '@/components/icons'
import { Scene } from '@/components/scene'
import { Status } from '@/components/status'
import { siteConfig } from '@/config/site'
import { plans } from '@/content/pricing'
import { formatPrice } from '@/lib/pricing'

// Reads the plans themselves, so the drawing never quotes a price the page has moved on from.
export function UpgradeScene() {
  const [current, next] = plans

  return (
    <Scene className="h-72 rounded-2xl sm:h-88 lg:h-full lg:min-h-96">
      <div className="relative w-94 pb-15 @max-sm:scale-90">
        <div className="absolute inset-x-1 bottom-1 flex h-36 -rotate-3 items-end justify-between rounded-2xl border border-primary/15 scene-tint px-5 pb-4 font-medium scene-lift">
          <span>{current.name}</span>
          <span className="tabular-nums">{formatPrice(current.yearly)} Per Month</span>
        </div>
        <div className="relative mx-auto w-79 rounded-2xl border bg-card p-5 scene-lift">
          <div className="flex items-center gap-3">
            <MalhamMark className="size-11 rounded-xl" />
            <div>
              <p className="text-xs font-medium text-muted-foreground">{siteConfig.name}</p>
              <p className="font-heading text-2xl leading-7 font-semibold tracking-tight">
                {next.name}
              </p>
            </div>
            <div className="ml-auto text-right">
              <p className="font-heading text-4xl font-semibold tracking-tight scene-ink">
                {formatPrice(next.yearly)}
              </p>
              <p className="text-xs font-medium text-muted-foreground">Per Month</p>
            </div>
          </div>
          <ul className="mt-4 space-y-3 border-t pt-4">
            {next.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-center gap-2.5 font-medium">
                <Status tone="success">
                  <CircleCheckIcon className="size-5" />
                </Status>
                {feature}
              </li>
            ))}
          </ul>
          <UpgradeArrows />
        </div>
      </div>
    </Scene>
  )
}

function UpgradeArrows() {
  return (
    <span className="absolute top-21 -right-7 grid size-17 rotate-6 place-items-center rounded-2xl border border-primary/20 bg-card scene-lift">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.5"
        className="size-12 scene-ink"
      >
        <path d="M6 33 24 22 42 33V43L24 32 6 43Z" className="fill-primary/15" />
        <path d="M6 16 24 5 42 16V26L24 15 6 26Z" fill="currentColor" />
      </svg>
    </span>
  )
}
