export type FeatureScene = 'call' | 'agenda' | 'change' | 'voice' | 'record'

type Feature = { scene: FeatureScene; title: string; description: string }

export const features = {
  eyebrow: '**Malham** For Software Houses',
  title: 'Every Yes From The Client, In Writing',
  description:
    'Malham sits in on client calls, prices the extra work and keeps **who approved what**, so nobody argues when the invoice arrives.',
  // The first one leads: it is drawn twice as wide.
  items: [
    {
      scene: 'call',
      title: 'Client Calls, Summed Up',
      description:
        'The call ends with **three decisions and two owners** already on the board, so nobody writes minutes again.',
    },
    {
      scene: 'agenda',
      title: 'Reviews Sit In Your Day',
      description:
        'Book the review once and **everyone gets the agenda** in their own calendar, the client included.',
    },
    {
      scene: 'change',
      title: 'Extra Work, Priced First',
      description:
        'A new request shows its hours and price, and work starts **only after the client approves**.',
    },
    {
      scene: 'voice',
      title: 'Voice Notes Become Text',
      description: 'Clients talk, the team reads. Every note is **searchable** the moment it ends.',
    },
    {
      scene: 'record',
      title: 'Nothing Moves Unseen',
      description: 'See who changed a milestone, an invoice or a date, **kept for a full year**.',
    },
  ] satisfies Feature[],
}
