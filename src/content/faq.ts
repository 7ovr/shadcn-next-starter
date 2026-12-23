export type Faq = { question: string; answer: string }

export type FaqTopic = { id: string; label: string; items: Faq[] }

export const faq = {
  eyebrow: '**Malham** Help',
  title: 'How Can We Help?',
  description:
    'Search every answer, or pick a topic. Most questions about **working with clients** are here.',
  empty: { title: 'No Answer For', hint: 'Try a shorter word, like **invoice** or **client**.' },
  topics: [
    {
      id: 'general',
      label: 'General',
      items: [
        {
          question: 'What does Malham replace?',
          answer:
            'The status report, the approval email and the invoice spreadsheet. Your code, designs and issues stay in the tools you already use.',
        },
        {
          question: 'How long does it take to set up?',
          answer:
            'Most studios share their first board the same morning. Connect GitHub or Linear, pick the project and its open issues are imported for you.',
        },
        {
          question: 'Can we use our own domain?',
          answer:
            'Yes, on every plan. Add one DNS record and clients open their board at an address like projects.wylam.example.',
        },
        {
          question: 'Can we take our data with us?',
          answer:
            'Yes. Export every project, approval and invoice as CSV and PDF at any time, from any plan, without asking us.',
        },
      ],
    },
    {
      id: 'clients',
      label: 'Clients',
      items: [
        {
          question: 'Do clients need an account?',
          answer:
            'No. They open a private link from their email and can comment, approve and pay. You can require a one-time code for sensitive projects.',
        },
        {
          question: 'What can a client see?',
          answer:
            'Only what you share. Internal notes, hourly rates and other projects are hidden from every client by default.',
        },
        {
          question: 'What happens when a client asks for more?',
          answer:
            'It becomes a change request with its own hours and price. Nobody starts on it until the client approves, and it goes on the next invoice.',
        },
        {
          question: 'Does an approval hold up later?',
          answer:
            'Each approval records who gave it, when, and the exact version they saw. You can attach that record to the invoice as a PDF.',
        },
      ],
    },
    {
      id: 'billing',
      label: 'Billing',
      items: [
        {
          question: 'Do you take a cut of our invoices?',
          answer:
            'No. Clients pay you through your own Stripe account, so only the standard Stripe fees apply on top of your plan.',
        },
        {
          question: 'Is the price per person?',
          answer:
            'No. Each plan is one price for the whole studio, with unlimited teammates and unlimited clients.',
        },
        {
          question: 'Can we switch plans later?',
          answer:
            'Any time. Moving up takes effect at once and you pay the difference; moving down applies from your next bill.',
        },
        {
          question: 'Can we get a refund?',
          answer:
            'Yearly plans come with a 30-day money-back guarantee. Write to us within 30 days of paying and you get all of it back.',
        },
      ],
    },
  ] as FaqTopic[],
}
