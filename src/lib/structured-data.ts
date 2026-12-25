import { siteConfig } from '@/config/site'
import type { Faq } from '@/content/faq'
import { plans } from '@/content/pricing'
import { plainText } from '@/lib/rich-text'
import { getSiteUrl } from '@/lib/site-url'

// A bare https://x.com says nothing about who the company is, so only real profile links count.
export function publicProfiles(links: string[]) {
  return links.filter((link) => new URL(link).pathname !== '/')
}

export function siteSchemas() {
  const url = getSiteUrl()
  const publisher = { '@type': 'Organization', name: siteConfig.name, url }

  return [
    {
      '@context': 'https://schema.org',
      ...publisher,
      logo: `${url}/brand/logo-512.png`,
      sameAs: publicProfiles(Object.values(siteConfig.social)),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteConfig.name,
      url,
      description: siteConfig.description,
      publisher,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: siteConfig.name,
      description: siteConfig.description,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url,
      publisher,
      offers: plans.map((plan) => ({
        '@type': 'Offer',
        name: plan.name,
        price: plan.monthly,
        priceCurrency: 'USD',
      })),
    },
  ]
}

// Built from the same items the FAQ section renders, so the markup always matches the page.
export function faqPageSchema(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: plainText(item.answer) },
    })),
  }
}
