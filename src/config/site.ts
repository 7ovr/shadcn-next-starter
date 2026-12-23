// Where the product itself runs. Until NEXT_PUBLIC_APP_URL is set, its buttons lead to the plans on this page.
const appUrl = process.env.NEXT_PUBLIC_APP_URL

export const siteConfig = {
  name: 'Malham',
  title: 'Client Project Software For Software Houses',
  description:
    'Malham runs client projects for software houses. See what is being built, what the client has approved and what has been paid, all on one board.',
  // The share image's line under the headline.
  tagline: 'See what is being built, what the client approved and what is paid.',
  keywords: [
    'client project management',
    'software house software',
    'client approval software',
    'change request tracking',
    'milestone invoicing',
  ],
  // Bump when the page copy changes; the sitemap reports it as lastmod.
  lastUpdated: '2026-12-23',
  company: 'Malham Ltd',
  links: {
    app: appUrl || '/#pricing',
    // No app yet means nowhere to sign in, so the header leaves the link out.
    signIn: appUrl || null,
    email: 'mailto:hello@malham.example',
    sales: 'mailto:sales@malham.example',
  },
  // Placeholders: point them at your own profiles.
  social: {
    github: 'https://github.com',
    x: 'https://x.com',
    linkedin: 'https://www.linkedin.com',
  },
} as const
