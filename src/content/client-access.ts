import { siteConfig } from '@/config/site'

export const clientAccess = {
  eyebrow: 'What **Byrness House** Can Open',
  title: 'Clients See Progress, Not Your Rates',
  description:
    'Invite the client to the real board instead of writing a status report. Internal notes and hourly rates **stay with the studio**.',
  points: [
    {
      title: 'A Role Per Project',
      description: 'The same client can approve one project and only follow another.',
    },
    {
      title: 'No Account Needed',
      description: 'They open the link from their email and approve from a phone.',
    },
    {
      title: 'One Switch To Stop Sharing',
      description: 'Turn a permission off and it applies at once, on every device.',
    },
  ],
  primaryAction: { label: 'Invite A Client', href: siteConfig.links.app },
  secondaryAction: { label: 'Read The Questions', href: '/#faq' },
}
