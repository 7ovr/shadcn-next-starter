import { ArrowRightIcon } from 'lucide-react'

import { ButtonLink } from '@/components/button-link'
import type { NavLink } from '@/content/navigation'
import { cn } from '@/lib/utils'

// The pair of buttons a section ends on: stacked and full width on a phone, side by side from there up.
export function SectionActions({
  primary,
  secondary,
  prominent = false,
}: {
  primary: NavLink
  secondary: NavLink
  prominent?: boolean
}) {
  return (
    <div className={cn('grid gap-3 sm:flex', prominent && 'w-full sm:w-auto')}>
      <ButtonLink href={primary.href} size="lg" prominent={prominent}>
        {primary.label}
        <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
      </ButtonLink>
      <ButtonLink href={secondary.href} size="lg" variant="secondary" prominent={prominent}>
        {secondary.label}
      </ButtonLink>
    </div>
  )
}
