import { siteConfig } from '@/config/site'

export type NavLink = { label: string; href: string }

export type ProductScene = 'boards' | 'approvals' | 'changes' | 'integrations'

export type ProductLink = NavLink & { scene: ProductScene; description: string }

// The header's Product menu, each row with its own small drawing.
export const productLinks: ProductLink[] = [
  {
    scene: 'boards',
    label: 'Project Boards',
    description: 'What is done, **what is next**',
    href: '/#how-it-works',
  },
  {
    scene: 'approvals',
    label: 'Client Approvals',
    description: 'Signed off **from a phone**',
    href: '/#client-access',
  },
  {
    scene: 'changes',
    label: 'Change Requests',
    description: 'Priced **before work starts**',
    href: '/#features',
  },
  {
    scene: 'integrations',
    label: 'Integrations',
    description: 'GitHub, Slack, Linear **and five more**',
    href: '/#integrations',
  },
]

export const headerNav: NavLink[] = [
  { label: 'Customers', href: '/#customers' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Questions', href: '/#faq' },
]

export const headerAction: NavLink = { label: 'Get Started', href: siteConfig.links.app }

export const signIn: NavLink | null = siteConfig.links.signIn
  ? { label: 'Sign In', href: siteConfig.links.signIn }
  : null

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'How It Works', href: '/#how-it-works' },
      { label: 'Features', href: '/#features' },
      { label: 'Client Access', href: '/#client-access' },
      { label: 'Integrations', href: '/#integrations' },
    ],
  },
  {
    title: 'Plans',
    links: [
      { label: 'Compare Plans', href: '/#pricing' },
      { label: 'Start For Free', href: siteConfig.links.app },
      { label: 'Talk To Sales', href: siteConfig.links.sales },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Questions', href: '/#faq' },
      { label: 'Customers', href: '/#customers' },
      { label: 'Email Us', href: siteConfig.links.email },
    ],
  },
]

export const footer = {
  description:
    'Run every client project on one board, and see **what is built, approved and paid**.',
  legal: `© 2026 ${siteConfig.company}. All rights reserved.`,
}
