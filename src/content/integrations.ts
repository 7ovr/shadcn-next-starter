import { siteConfig } from '@/config/site'

export type Tool = 'github' | 'slack' | 'linear' | 'figma' | 'notion' | 'gmail' | 'zoom' | 'stripe'

export const integrations = {
  title: 'Keep The Tools Your Team Already Uses',
  description:
    '**Pull requests**, **design files** and **issues** land on the project they belong to, and Stripe marks the milestone paid.',
  primaryAction: { label: 'Connect Your Tools', href: siteConfig.links.app },
  secondaryAction: { label: 'Ask About A Tool', href: siteConfig.links.email },
  hub: 'Your Projects',
  // Eight, so they fill the grid around the hub.
  tools: [
    { tool: 'github', name: 'GitHub', brings: 'Code' },
    { tool: 'slack', name: 'Slack', brings: 'Threads' },
    { tool: 'linear', name: 'Linear', brings: 'Issues' },
    { tool: 'figma', name: 'Figma', brings: 'Designs' },
    { tool: 'notion', name: 'Notion', brings: 'Specs' },
    { tool: 'gmail', name: 'Gmail', brings: 'Emails' },
    { tool: 'zoom', name: 'Zoom', brings: 'Calls' },
    { tool: 'stripe', name: 'Stripe', brings: 'Payments' },
  ] satisfies { tool: Tool; name: string; brings: string }[],
}
