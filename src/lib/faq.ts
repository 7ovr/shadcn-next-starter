import type { FaqTopic } from '@/content/faq'
import { plainText } from '@/lib/rich-text'

export function faqId(question: string) {
  return `faq-${question
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-$/, '')}`
}

// Topics without a match stay in the list, so their tab can be shown as empty.
export function searchTopics(topics: FaqTopic[], query: string): FaqTopic[] {
  const term = query.trim().toLowerCase()
  return topics.map((topic) => ({
    ...topic,
    items: topic.items.filter((item) =>
      [item.question, plainText(item.answer)].some((text) => text.toLowerCase().includes(term)),
    ),
  }))
}
