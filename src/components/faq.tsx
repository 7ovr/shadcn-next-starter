import { FaqTopics } from '@/components/faq-topics'
import { LogoMark } from '@/components/icons'
import { JsonLd } from '@/components/json-ld'
import { Section, SectionEyebrow, SectionHeading } from '@/components/section'
import { faq } from '@/content/faq'
import { faqPageSchema } from '@/lib/structured-data'

export function Faq() {
  return (
    <Section id="faq">
      {/* The FAQPage markup lives with the questions it describes, so dropping the section drops both. */}
      <JsonLd data={faqPageSchema(faq.topics.flatMap((topic) => topic.items))} />
      <SectionHeading
        align="center"
        sectionId="faq"
        eyebrow={
          <SectionEyebrow mark={<LogoMark className="size-4 shrink-0 text-foreground" />}>
            {faq.eyebrow}
          </SectionEyebrow>
        }
        title={faq.title}
        description={faq.description}
      />
      <div className="mx-auto mt-8 max-w-3xl">
        <FaqTopics topics={faq.topics} empty={faq.empty} />
      </div>
    </Section>
  )
}
