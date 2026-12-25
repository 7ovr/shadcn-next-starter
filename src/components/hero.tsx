import { ChevronRightIcon } from 'lucide-react'

import { HeroScene } from '@/components/hero-scene'
import {
  AlnmouthLogo,
  AmbleLogo,
  CrasterLogo,
  MalhamMark,
  OvinghamLogo,
  WylamLogo,
} from '@/components/icons'
import { SectionActions } from '@/components/section-actions'
import { SiteLink } from '@/components/site-link'
import { hero } from '@/content/hero'
import { richText } from '@/lib/rich-text'
import { cn } from '@/lib/utils'

// Each customer's wordmark keeps its own weight and spacing, the way a row of real logos would.
const CUSTOMERS = [
  { name: 'Wylam', Mark: WylamLogo, className: 'font-bold tracking-tight' },
  { name: 'Alnmouth', Mark: AlnmouthLogo, className: 'font-semibold tracking-tight' },
  {
    name: 'Craster',
    Mark: CrasterLogo,
    className: 'text-base font-medium tracking-widest uppercase',
  },
  { name: 'amble', Mark: AmbleLogo, className: 'font-semibold tracking-tighter' },
  { name: 'Ovingham', Mark: OvinghamLogo, className: 'font-normal tracking-tight' },
]

export function Hero() {
  const [before] = hero.title.split(hero.titleEmphasis)

  return (
    <section
      aria-labelledby="hero-title"
      className="px-4 pt-16 pb-12 text-pretty sm:px-6 sm:pt-24 sm:pb-16"
    >
      <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
        <div className="animate-rise-fade motion-reduce:animate-none">
          <SiteLink
            href={hero.release.href}
            className="gap-2 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <MalhamMark className="size-5 shrink-0 rounded-md" />
            <span>{richText(hero.release.text)}</span>
            <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0" />
          </SiteLink>
        </div>

        {/* No fade on the headline: it is the largest paint, and a transparent element is skipped for it. */}
        <h1
          id="hero-title"
          className="-mx-2 mt-6 max-w-4xl animate-rise font-heading text-4xl font-semibold tracking-tight text-balance delay-75 motion-reduce:animate-none sm:text-6xl md:text-7xl"
        >
          {before}
          <span className="relative inline-block scene-ink">
            {hero.titleEmphasis}
            <Swash />
          </span>
        </h1>

        <p className="mt-7 max-w-xl animate-rise-fade text-base text-muted-foreground delay-150 motion-reduce:animate-none sm:text-lg">
          {richText(hero.description)}
        </p>

        <div className="mt-9 flex w-full animate-rise-fade justify-center delay-200 motion-reduce:animate-none">
          <SectionActions prominent primary={hero.primaryAction} secondary={hero.secondaryAction} />
        </div>

        <HeroScene />

        <div className="mt-12 w-full max-w-4xl border-t sm:mt-20">
          <p className="mt-8 text-sm text-muted-foreground">{richText(hero.proof)}</p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-10">
            {CUSTOMERS.map(({ name, Mark, className }) => (
              <li
                key={name}
                translate="no"
                className="flex items-center gap-2 text-lg leading-none text-foreground/80"
              >
                <Mark className="size-6 shrink-0" />
                <span className={cn('font-heading', className)}>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

// One pen stroke under the words that matter; it stretches with them and keeps its thickness.
function Swash() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 14"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-1 left-0 h-1.5 w-full sm:-bottom-2 sm:h-3"
    >
      <path
        d="M3 10C70 3 190 2 297 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
