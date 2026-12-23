import { describe, expect, it } from 'vitest'

import { faqId, searchTopics } from '@/lib/faq'

const topics = [
  {
    id: 'general',
    label: 'General',
    items: [
      { question: 'What is it?', answer: 'A board for **client work**.' },
      { question: 'Does it work on a phone?', answer: 'Yes.' },
    ],
  },
  { id: 'billing', label: 'Billing', items: [{ question: 'Can I cancel?', answer: 'Any day.' }] },
]

describe('faqId', () => {
  it('gives a question a stable id for its link', () => {
    expect(faqId("What's a change request?")).toBe('faq-what-s-a-change-request')
  })
})

describe('searchTopics', () => {
  it('returns everything for an empty search', () => {
    expect(searchTopics(topics, '  ')).toEqual(topics)
  })

  it('matches questions and answers in any case, and keeps topics without a match', () => {
    const [general, billing] = searchTopics(topics, 'CLIENT WORK')

    expect(general.items.map((item) => item.question)).toEqual(['What is it?'])
    expect(billing.items).toEqual([])
  })
})
