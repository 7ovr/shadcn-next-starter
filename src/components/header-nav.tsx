'use client'

import {
  ApprovalsScene,
  BoardsScene,
  ChangesScene,
  IntegrationsScene,
} from '@/components/product-scenes'
import { SiteLink } from '@/components/site-link'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { type ProductScene, headerNav, productLinks } from '@/content/navigation'
import { richText } from '@/lib/rich-text'

const SCENES = {
  boards: BoardsScene,
  approvals: ApprovalsScene,
  changes: ChangesScene,
  integrations: IntegrationsScene,
} satisfies Record<ProductScene, React.ComponentType>

export function HeaderNav() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-144 grid-cols-2 gap-1">
              {productLinks.map((link) => {
                const Drawing = SCENES[link.scene]
                return (
                  <li key={link.scene} className="grid">
                    <NavigationMenuLink closeOnClick render={<SiteLink href={link.href} />}>
                      <span className="flex w-full flex-col gap-3">
                        <Drawing />
                        <span className="flex flex-col gap-1 px-1 pb-1">
                          <span className="font-medium">{link.label}</span>
                          <span className="text-muted-foreground">
                            {richText(link.description)}
                          </span>
                        </span>
                      </span>
                    </NavigationMenuLink>
                  </li>
                )
              })}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        {headerNav.map((link) => (
          <NavigationMenuItem key={link.href}>
            <NavigationMenuLink render={<SiteLink href={link.href} />}>
              <span className="px-1 font-medium">{link.label}</span>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}
