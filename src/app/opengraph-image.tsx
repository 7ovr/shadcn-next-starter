import { siteConfig } from '@/config/site'
import { hero } from '@/content/hero'
import { headerAction } from '@/content/navigation'
import { OG_CONTENT_TYPE, OG_SIZE, createOgImage } from '@/lib/og'

export const alt = `${siteConfig.name}: ${siteConfig.title}`
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return createOgImage({
    // Breaks where the page does, so the last words stay together.
    title: hero.title.replace(` ${hero.titleEmphasis}`, `\n${hero.titleEmphasis}`),
    description: siteConfig.tagline,
    cta: headerAction.label,
  })
}
