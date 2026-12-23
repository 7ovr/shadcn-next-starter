import { StarIcon } from 'lucide-react'

import { PersonPhoto } from '@/components/person-photo'
import { Section, SectionHeading } from '@/components/section'
import { Status } from '@/components/status'
import { testimonials } from '@/content/testimonials'
import { richText } from '@/lib/rich-text'

export function Testimonials() {
  return (
    <Section id="customers">
      <SectionHeading align="center" sectionId="customers" title={testimonials.title} />
      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.items.map(({ person, quote, rating }) => (
          <figure key={person.name} className="flex min-w-0 flex-col gap-5">
            <figcaption className="flex items-center gap-3">
              <PersonPhoto person={person} className="size-14 rounded-xl" />
              <span className="min-w-0 flex-1 wrap-anywhere">
                <span className="block font-heading text-lg leading-tight font-semibold">
                  {person.name}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{person.role}</span>
              </span>
              <span className="flex items-center gap-1.5 font-medium tabular-nums">
                <Status tone="warning">
                  <StarIcon aria-hidden="true" className="size-4 fill-current" />
                </Status>
                <span className="sr-only">Rated </span>
                {rating}
                <span className="sr-only"> out of 5</span>
              </span>
            </figcaption>
            <blockquote className="text-lg leading-relaxed text-muted-foreground">
              “{richText(quote)}”
            </blockquote>
          </figure>
        ))}
      </div>
    </Section>
  )
}
