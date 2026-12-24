import { ButtonLink } from '@/components/button-link'
import { GithubMark, LinkedinMark, XMark } from '@/components/icons'
import { LogoLink } from '@/components/logo'
import { SiteLink } from '@/components/site-link'
import { FooterThemeToggle } from '@/components/theme-toggle'
import { siteConfig } from '@/config/site'
import { footer, footerColumns } from '@/content/navigation'
import { richText } from '@/lib/rich-text'

const SOCIAL = [
  { name: 'GitHub', href: siteConfig.social.github, Mark: GithubMark },
  { name: 'X', href: siteConfig.social.x, Mark: XMark },
  { name: 'LinkedIn', href: siteConfig.social.linkedin, Mark: LinkedinMark },
]

export function SiteFooter() {
  return (
    <footer className="border-t px-4 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-10 py-12 md:grid-cols-5 md:gap-12">
          <div className="flex max-w-sm flex-col items-start gap-4 md:col-span-2">
            <LogoLink />
            <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
              {richText(footer.description)}
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:col-span-3"
          >
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="font-heading text-sm font-semibold">{column.title}</h2>
                <ul className="mt-4 flex flex-col lg:gap-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <SiteLink
                        href={link.href}
                        className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                      >
                        {link.label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t py-6 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">{footer.legal}</p>
          {/* On touch the icons sit in 44px boxes, so the row moves out until the first icon meets the edge. */}
          <div className="flex flex-wrap items-center gap-1 text-muted-foreground max-sm:-ml-3.5">
            {SOCIAL.map(({ name, href, Mark }) => (
              <ButtonLink
                key={name}
                href={href}
                variant="ghost"
                size="icon"
                aria-label={`${siteConfig.name} On ${name}`}
              >
                <Mark />
              </ButtonLink>
            ))}
            <span className="text-foreground sm:ml-2">
              <FooterThemeToggle />
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
