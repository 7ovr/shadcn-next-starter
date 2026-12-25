import Image from 'next/image'

import type { Person } from '@/content/people'
import { cn } from '@/lib/utils'

// The name always stands beside the photo, so the photo itself stays silent for screen readers.
export function PersonPhoto({ person, className }: { person: Person; className: string }) {
  return (
    <Image
      src={person.photo}
      alt=""
      sizes="64px"
      className={cn('shrink-0 bg-muted object-cover object-top', className)}
    />
  )
}
