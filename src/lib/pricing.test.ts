import { describe, expect, it } from 'vitest'

import { formatPrice, yearlySaving } from '@/lib/pricing'

describe('yearlySaving', () => {
  it('is what twelve months cost less when they are billed at once', () => {
    expect(yearlySaving({ monthly: 29, yearly: 24 })).toBe(60)
    expect(yearlySaving({ monthly: 0, yearly: 0 })).toBe(0)
  })
})

describe('formatPrice', () => {
  it('groups thousands', () => {
    expect(formatPrice(1188)).toBe('$1,188')
  })
})
