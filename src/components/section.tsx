import { richText } from '@/lib/rich-text'
import { cn } from '@/lib/utils'

function titleIdFor(sectionId: string) {
  return `${sectionId}-title`
}

// Every section shares one padding and one width, and is labelled by its h2, whose id comes from the section's own.
export function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={titleIdFor(id)}
      className="px-4 py-16 text-pretty sm:px-6 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  )
}

// The line above a heading: a coloured mark and a few words.
export function SectionEyebrow({ mark, children }: { mark: React.ReactNode; children: string }) {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      {mark}
      <span>{richText(children)}</span>
    </p>
  )
}

export function SectionTitle({
  sectionId,
  children,
}: {
  sectionId: string
  children: React.ReactNode
}) {
  return (
    <h2
      id={titleIdFor(sectionId)}
      className="font-heading text-3xl font-semibold tracking-tight text-balance wrap-anywhere sm:text-5xl"
    >
      {children}
    </h2>
  )
}

export function SectionDescription({ children }: { children: string }) {
  return <p className="text-base text-muted-foreground sm:text-lg">{richText(children)}</p>
}

export function SectionHeading({
  sectionId,
  eyebrow,
  title,
  description,
  align = 'start',
}: {
  sectionId: string
  eyebrow?: React.ReactNode
  title: string
  description?: string
  align?: 'center' | 'start'
}) {
  return (
    <div
      className={cn(
        'flex max-w-2xl reveal flex-col gap-4',
        align === 'center' && 'mx-auto items-center text-center text-balance',
      )}
    >
      {eyebrow}
      <SectionTitle sectionId={sectionId}>{title}</SectionTitle>
      {description && <SectionDescription>{description}</SectionDescription>}
    </div>
  )
}
