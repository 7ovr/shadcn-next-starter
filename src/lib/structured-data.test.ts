import { describe, expect, it } from 'vitest'

import { faqPageSchema, publicProfiles } from '@/lib/structured-data'

describe('faqPageSchema', () => {
  it('gives each answer the text the page shows, without the emphasis marks', () => {
    const schema = faqPageSchema([{ question: 'Can I cancel?', answer: 'Yes, on **any day**.' }])

    expect(schema.mainEntity).toEqual([
      {
        '@type': 'Question',
        name: 'Can I cancel?',
        acceptedAnswer: { '@type': 'Answer', text: 'Yes, on any day.' },
      },
    ])
  })
})

describe('publicProfiles', () => {
  it('leaves out links that name a network but no profile on it', () => {
    expect(publicProfiles(['https://x.com', 'https://github.com/example'])).toEqual([
      'https://github.com/example',
    ])
  })
})
