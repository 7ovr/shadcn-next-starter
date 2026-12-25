import type { VariantProps } from 'class-variance-authority'

import { SiteLink, type SiteLinkProps } from '@/components/site-link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type ButtonLinkProps = Omit<SiteLinkProps, 'className'> &
  VariantProps<typeof buttonVariants> & {
    // The page's main action, larger than any size a preset ships.
    prominent?: boolean
    fullWidth?: boolean
  }

// A link styled as a Button. cn resolves the variant's conflicting classes, as Button itself does.
export function ButtonLink({ variant, size, prominent, fullWidth, ...props }: ButtonLinkProps) {
  return (
    <SiteLink
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size }),
        prominent && 'h-12 px-7 text-base has-data-[icon=inline-end]:pr-6',
        fullWidth && 'w-full',
      )}
      {...props}
    />
  )
}
