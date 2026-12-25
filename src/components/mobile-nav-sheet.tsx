'use client'

import {
  ChevronRightIcon,
  CircleCheckIcon,
  FilePlusIcon,
  KanbanIcon,
  type LucideIcon,
  PlugIcon,
} from 'lucide-react'

import { ButtonLink } from '@/components/button-link'
import { Logo } from '@/components/logo'
import { SiteLink } from '@/components/site-link'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import {
  type ProductScene,
  headerAction,
  headerNav,
  productLinks,
  signIn,
} from '@/content/navigation'
import { richText } from '@/lib/rich-text'

const ICONS = {
  boards: KanbanIcon,
  approvals: CircleCheckIcon,
  changes: FilePlusIcon,
  integrations: PlugIcon,
} satisfies Record<ProductScene, LucideIcon>

export function MobileNavSheet({
  open,
  onOpenChange,
  trigger,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  trigger: React.RefObject<HTMLButtonElement | null>
}) {
  const close = () => onOpenChange(false)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      {/* The trigger lives outside the sheet, so closing hands focus back to it by name. */}
      <SheetContent side="right" finalFocus={trigger}>
        <SheetHeader>
          {/* The logo shows instead, while the title still names the dialog. */}
          <span className="sr-only">
            <SheetTitle>Menu</SheetTitle>
          </span>
          <span className="flex h-9 items-center">
            <Logo />
          </span>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col px-4">
          <ul className="flex flex-col border-b pb-3">
            {productLinks.map((link) => {
              const Icon = ICONS[link.scene]
              return (
                <li key={link.scene} className="grid">
                  <SiteLink
                    href={link.href}
                    onClick={close}
                    className="gap-3 rounded-lg py-2.5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    <Icon aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 self-start" />
                    <span className="flex flex-col gap-0.5">
                      <span className="font-medium">{link.label}</span>
                      <span className="text-sm text-muted-foreground">
                        {richText(link.description)}
                      </span>
                    </span>
                  </SiteLink>
                </li>
              )
            })}
          </ul>
          <ul className="flex flex-col divide-y">
            {headerNav.map((link) => (
              <li key={link.href} className="grid">
                <SiteLink
                  href={link.href}
                  onClick={close}
                  className="h-14 justify-between rounded-lg font-heading text-xl font-semibold tracking-tight focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  {link.label}
                  <ChevronRightIcon aria-hidden="true" className="size-4 text-muted-foreground" />
                </SiteLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto grid gap-2 border-t p-4">
          {signIn && (
            <ButtonLink href={signIn.href} variant="secondary" size="lg" onClick={close}>
              {signIn.label}
            </ButtonLink>
          )}
          <ButtonLink href={headerAction.href} size="lg" onClick={close}>
            {headerAction.label}
          </ButtonLink>
        </div>
      </SheetContent>
    </Sheet>
  )
}
