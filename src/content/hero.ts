import { siteConfig } from '@/config/site'

// Words between ** are emphasised, on the page and nowhere else.
export const hero = {
  release: { text: '**Malham 3** Prices Change Requests', href: '/#features' },
  title: 'Every client project, approved and paid.',
  // The part of the headline that gets the pen stroke.
  titleEmphasis: 'approved and paid.',
  description:
    'Malham shows what is being built, keeps every client approval in writing and sends **the invoice the day a milestone is signed off**.',
  primaryAction: { label: 'Start For Free', href: siteConfig.links.app },
  secondaryAction: { label: 'See How It Works', href: '/#how-it-works' },
  proof: 'Client work runs on Malham at **1,400 Software Houses**',
}
