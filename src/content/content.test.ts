import { describe, expect, it } from 'vitest'

import { clientAccess } from '@/content/client-access'
import { cta } from '@/content/cta'
import { faq } from '@/content/faq'
import { features } from '@/content/features'
import { hero } from '@/content/hero'
import { howItWorks } from '@/content/how-it-works'
import { integrations } from '@/content/integrations'
import { footer, footerColumns, headerAction, headerNav, productLinks } from '@/content/navigation'
import { notFound } from '@/content/not-found'
import { plans, pricing } from '@/content/pricing'
import { testimonials } from '@/content/testimonials'
import { plainText } from '@/lib/rich-text'

// Built from code points, so the rule against dashes holds in this file too.
const DASHES = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`)

// Every string in a piece of content, however deeply it is nested.
function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(strings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings)
  return []
}

const sections = [
  hero,
  howItWorks,
  features,
  clientAccess,
  integrations,
  testimonials,
  pricing,
  faq,
  cta,
  notFound,
]

const questions = faq.topics.flatMap((topic) => topic.items.map((item) => item.question))

const labels = [
  ...sections.flatMap((section) => (section === hero ? [] : [section.title])),
  ...sections.flatMap((section) => ('eyebrow' in section ? [section.eyebrow] : [])),
  ...sections.flatMap((section) =>
    'primaryAction' in section ? [section.primaryAction.label, section.secondaryAction.label] : [],
  ),
  hero.release.text,
  headerAction.label,
  notFound.action.label,
  cta.titleEmphasis,
  integrations.hub,
  ...howItWorks.steps.map((step) => step.title),
  ...features.items.map((item) => item.title),
  ...clientAccess.points.map((point) => point.title),
  ...integrations.tools.map((tool) => tool.brings),
  ...plans.flatMap((plan) => [plan.name, plan.action.label]),
  ...faq.topics.map((topic) => topic.label),
  ...productLinks.map((link) => link.label),
  ...headerNav.map((link) => link.label),
  ...footerColumns.flatMap((column) => [column.title, ...column.links.map((link) => link.label)]),
].map(plainText)

describe('content', () => {
  it('never uses an em dash or an en dash', () => {
    const offenders = strings([
      ...sections,
      plans,
      headerAction,
      headerNav,
      productLinks,
      footerColumns,
      footer,
    ]).filter((text) => DASHES.test(text))
    expect(offenders).toEqual([])
  })

  it('writes every label in Title Case', () => {
    const offenders = labels.filter((label) => label.split(' ').some((word) => /^[a-z]/.test(word)))
    expect(offenders).toEqual([])
  })

  // Questions read as sentences, the way a visitor would ask them.
  it('asks every FAQ question as a sentence', () => {
    const offenders = questions.filter((question) => {
      const titleCase = question.split(' ').every((word) => !/^[a-z]/.test(word))
      return titleCase || !question.endsWith('?')
    })
    expect(offenders).toEqual([])
  })

  it('emphasises words that are really in the hero headline', () => {
    expect(hero.title).toContain(hero.titleEmphasis)
  })

  it('keeps FAQ questions unique, because each one is its accordion value and its link', () => {
    expect(new Set(questions).size).toBe(questions.length)
  })

  it('fills the integrations grid around the hub', () => {
    expect(integrations.tools).toHaveLength(8)
  })
})
