'use client'

import { CheckIcon, SparklesIcon, TagIcon } from 'lucide-react'
import { useState } from 'react'

import { ButtonLink } from '@/components/button-link'
import { Status } from '@/components/status'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Plan } from '@/content/pricing'
import { formatPrice, yearlySaving } from '@/lib/pricing'
import { cn } from '@/lib/utils'

type Billing = 'monthly' | 'yearly'

const BILLING_LABELS = { monthly: 'Billed Monthly', yearly: 'Billed Yearly' }

// The billing tabs and the prices they change. The heading and the drawings come in from the server.
export function PricingPlans({
  plans,
  heading,
  description,
}: {
  plans: { plan: Plan; drawing: React.ReactNode }[]
  heading: React.ReactNode
  description: React.ReactNode
}) {
  const [billing, setBilling] = useState<Billing>('yearly')

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-5 lg:items-end lg:gap-16">
        <div className="lg:col-span-3">{heading}</div>
        <div className="flex flex-col items-start gap-6 lg:col-span-2">
          {description}
          <div className="flex items-center gap-3 text-sm noscript:hidden">
            <Tabs
              value={billing}
              onValueChange={(next) => setBilling(next === 'monthly' ? 'monthly' : 'yearly')}
            >
              <TabsList aria-label="Billing Period">
                <TabsTrigger value="monthly">
                  <span className="px-2">Monthly</span>
                </TabsTrigger>
                <TabsTrigger value="yearly">
                  <span className="px-2">Yearly</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <Status tone="success" className="font-semibold">
              2 Months Free
            </Status>
          </div>
        </div>
      </div>
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {plans.map(({ plan, drawing }) => (
          <PlanCard key={plan.name} plan={plan} billing={billing}>
            {drawing}
          </PlanCard>
        ))}
      </div>
    </>
  )
}

// Each card takes five shared rows, so prices, drawings and buttons line up across all three; on a tablet the drawing stands beside the rest.
function PlanCard({
  plan,
  billing,
  children,
}: {
  plan: Plan
  billing: Billing
  children: React.ReactNode
}) {
  const saving = yearlySaving(plan)

  return (
    <article
      className={cn(
        'flex flex-col gap-6 rounded-3xl border bg-card p-6 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-10 lg:row-span-5 lg:grid lg:grid-rows-subgrid',
        plan.recommended && 'border-primary inset-ring inset-ring-primary',
      )}
    >
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-heading text-lg font-semibold">{plan.name}</h3>
          {plan.recommended && (
            <PlanNote>
              <SparklesIcon aria-hidden="true" className="size-3" />
              Recommended
            </PlanNote>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{plan.summary}</p>
      </div>
      <PlanPrice plan={plan} billing={billing} />
      <div
        className={cn(
          '@container relative flex aspect-16/10 items-center justify-center overflow-hidden rounded-2xl border scene-backdrop text-card-foreground md:max-lg:col-start-2 md:max-lg:row-span-4 md:max-lg:row-start-1 md:max-lg:aspect-auto',
          saving > 0 && 'pb-9',
        )}
      >
        <div aria-hidden="true" data-nosnippet className="shrink-0 @max-2xs:scale-80">
          {children}
        </div>
        {saving > 0 && (
          <p className="absolute bottom-3 left-3 grid rounded-4xl bg-background tabular-nums">
            <PlanNote>
              <TagIcon aria-hidden="true" className="size-3" />
              {billing === 'yearly'
                ? `You Save ${formatPrice(saving)} A Year`
                : `Save ${formatPrice(saving)} Yearly`}
            </PlanNote>
          </p>
        )}
      </div>
      <ul className="flex flex-col gap-3 text-sm">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Status tone="success" className="mt-0.5">
              <CheckIcon aria-hidden="true" className="size-4" />
            </Status>
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-2">
        <ButtonLink
          fullWidth
          href={plan.action.href}
          size="lg"
          variant={plan.recommended ? 'default' : 'secondary'}
        >
          {plan.action.label}
        </ButtonLink>
      </div>
    </article>
  )
}

function PlanNote({ children }: { children: React.ReactNode }) {
  return (
    <Status
      soft
      edge
      tone="success"
      className="h-5 items-center gap-1 rounded-4xl px-2 text-xs font-medium whitespace-nowrap"
    >
      {children}
    </Status>
  )
}

// Both prices share one cell, so the note beside them never moves when the billing changes.
function PlanPrice({ plan, billing }: { plan: Plan; billing: Billing }) {
  const free = plan.monthly === 0

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <p className="grid font-heading text-5xl font-bold tracking-tight tabular-nums">
        <span aria-hidden="true" className="invisible col-start-1 row-start-1">
          {formatPrice(plan.monthly)}
        </span>
        <span className="col-start-1 row-start-1">{formatPrice(plan[billing])}</span>
      </p>
      <p className="flex flex-col text-sm whitespace-nowrap">
        <span className="font-medium">{free ? 'Free Forever' : 'Per Month'}</span>
        <span className="text-muted-foreground">
          {free ? (
            'No Card Needed'
          ) : (
            <>
              {billing === 'yearly' && (
                <span className="font-medium text-foreground tabular-nums">
                  {formatPrice(plan.yearly * 12)}{' '}
                </span>
              )}
              {BILLING_LABELS[billing]}
            </>
          )}
        </span>
      </p>
    </div>
  )
}
