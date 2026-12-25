import { type Person, people } from '@/content/people'

type Testimonial = { person: Person; quote: string; rating: number }

export const testimonials = {
  title: 'From First Call To Final Invoice',
  items: [
    {
      person: people.emily,
      quote:
        'We used to chase clients for a yes in five different inboxes. **Now the approval sits next to the work.**',
      rating: 5,
    },
    {
      person: people.yui,
      quote:
        'Clients comment on the design itself, not on a screenshot of it. **Our review calls went from an hour to twenty minutes.**',
      rating: 5,
    },
    {
      person: people.daniel,
      quote:
        'Every extra request shows its hours before anyone starts. **We stopped giving away a week of work per project.**',
      rating: 4,
    },
    {
      person: people.leyla,
      quote:
        'I open one board and know what the client has seen. **No more asking around before I send a file.**',
      rating: 5,
    },
    {
      person: people.sophie,
      quote:
        'I am on the client side of this. **I can see where our site stands without writing to anyone.**',
      rating: 5,
    },
    {
      person: people.niamh,
      quote:
        'The invoice goes out the day a milestone is approved. **We get paid eleven days sooner than last year.**',
      rating: 5,
    },
  ] satisfies Testimonial[],
}
