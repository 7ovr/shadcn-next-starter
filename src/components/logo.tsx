import { HomeLink } from '@/components/home-link'
import { MalhamMark } from '@/components/icons'
import { siteConfig } from '@/config/site'

export function Logo() {
  return (
    <span translate="no" className="flex items-center gap-2.5 text-foreground">
      <MalhamMark className="size-7 shrink-0 rounded-lg" />
      <span className="font-heading text-lg font-semibold tracking-tight">{siteConfig.name}</span>
    </span>
  )
}

// The logo as the way home, in the header and the footer alike.
export function LogoLink() {
  return (
    <HomeLink
      aria-label={siteConfig.name}
      className="rounded-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <Logo />
    </HomeLink>
  )
}
