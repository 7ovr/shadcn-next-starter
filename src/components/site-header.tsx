import { ArrowRightIcon } from 'lucide-react'

import { ButtonLink } from '@/components/button-link'
import { HeaderNav } from '@/components/header-nav'
import { LogoLink } from '@/components/logo'
import { MobileNav } from '@/components/mobile-nav'
import { headerAction, signIn } from '@/content/navigation'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background px-4 sm:px-6">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6">
        <LogoLink />
        <div className="max-lg:hidden">
          <HeaderNav />
        </div>
        <div className="ml-auto flex items-center gap-2">
          {signIn && (
            <span className="max-sm:hidden">
              <ButtonLink href={signIn.href} variant="ghost">
                {signIn.label}
              </ButtonLink>
            </span>
          )}
          <span className="max-sm:hidden">
            <ButtonLink href={headerAction.href}>
              {headerAction.label}
              <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
            </ButtonLink>
          </span>
          <span className="lg:hidden">
            <MobileNav />
          </span>
        </div>
      </div>
    </header>
  )
}
