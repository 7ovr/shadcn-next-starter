import { siteConfig } from '@/config/site'

export type PlanScene = 'starter' | 'studio' | 'house'

export type Plan = {
  name: string
  summary: string
  // Dollars a month. yearly is the monthly price when twelve months are billed at once.
  monthly: number
  yearly: number
  scene: PlanScene
  features: string[]
  action: { label: string; href: string }
  recommended?: boolean
}

export const pricing = {
  eyebrow: 'Your Clients Pay Through **Stripe**, In 40 Currencies',
  title: 'Pay Once A Year And Keep Two Months',
  description:
    'Every plan comes with as many clients as you like. Bill yearly and **two months are on us**, on both paid plans.',
}

export const plans: Plan[] = [
  {
    name: 'Starter',
    summary: 'For a freelancer with a few projects.',
    monthly: 0,
    yearly: 0,
    scene: 'starter',
    features: ['Up to 3 active projects', 'Client approvals', 'Card and bank payments'],
    action: { label: 'Start For Free', href: siteConfig.links.app },
  },
  {
    name: 'Studio',
    summary: 'For a team that ships every week.',
    monthly: 29,
    yearly: 24,
    scene: 'studio',
    features: [
      'Unlimited projects',
      'Priced change requests',
      'Call summaries and transcripts',
      'Late payment reminders',
    ],
    action: { label: 'Start 14-Day Trial', href: siteConfig.links.app },
    recommended: true,
  },
  {
    name: 'House',
    summary: 'For a house with several companies.',
    monthly: 99,
    yearly: 82,
    scene: 'house',
    features: [
      'Everything in Studio',
      'Several legal entities',
      'Single sign-on',
      'A named account manager',
    ],
    action: { label: 'Talk To Sales', href: siteConfig.links.sales },
  },
]
