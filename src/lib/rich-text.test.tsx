import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { plainText, richText } from '@/lib/rich-text'

describe('richText', () => {
  it('turns starred words into emphasis and leaves the rest as text', () => {
    const { container } = render(<p>{richText('Runs work at **1,400 Software Houses** today')}</p>)

    expect(container.querySelector('strong')).toHaveTextContent('1,400 Software Houses')
    expect(container).toHaveTextContent('Runs work at 1,400 Software Houses today')
  })

  it('leaves stray stars alone', () => {
    const { container } = render(<p>{richText('2 ** 3 is 8')}</p>)

    expect(container.querySelector('strong')).toBeNull()
    expect(container).toHaveTextContent('2 ** 3 is 8')
  })
})

describe('plainText', () => {
  it('drops the stars, for structured data and search', () => {
    expect(plainText('Pay **once a year** and save')).toBe('Pay once a year and save')
  })
})
