import { ClientAccess } from '@/components/client-access'
import { Cta } from '@/components/cta'
import { Faq } from '@/components/faq'
import { Features } from '@/components/features'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { Integrations } from '@/components/integrations'
import { Pricing } from '@/components/pricing'
import { Testimonials } from '@/components/testimonials'
import { createMetadata } from '@/lib/metadata'

export const metadata = createMetadata({ path: '/' })

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <ClientAccess />
      <Integrations />
      <Testimonials />
      <Pricing />
      <Faq />
      <Cta />
    </>
  )
}
