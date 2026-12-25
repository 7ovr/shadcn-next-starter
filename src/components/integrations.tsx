import {
  type BrandMark,
  FigmaMark,
  GithubMark,
  GmailMark,
  LinearMark,
  MalhamMark,
  NotionMark,
  SlackMark,
  StripeMark,
  ZoomMark,
} from '@/components/icons'
import { Section, SectionHeading } from '@/components/section'
import { SectionActions } from '@/components/section-actions'
import { siteConfig } from '@/config/site'
import { type Tool, integrations } from '@/content/integrations'

const MARKS = {
  github: GithubMark,
  slack: SlackMark,
  linear: LinearMark,
  figma: FigmaMark,
  notion: NotionMark,
  gmail: GmailMark,
  zoom: ZoomMark,
  stripe: StripeMark,
} satisfies Record<Tool, BrandMark>

export function Integrations() {
  const { tools } = integrations

  return (
    <Section id="integrations">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-8 lg:order-last">
          <SectionHeading
            sectionId="integrations"
            title={integrations.title}
            description={integrations.description}
          />
          <SectionActions
            primary={integrations.primaryAction}
            secondary={integrations.secondaryAction}
          />
        </div>

        {/* The grid's own background shows through one-pixel gaps, so every line is drawn exactly once. */}
        <ul className="grid aspect-square grid-cols-3 grid-rows-3 gap-px overflow-hidden rounded-3xl border bg-border sm:aspect-5/4">
          {tools.slice(0, 4).map((item) => (
            <ToolCell key={item.tool} {...item} />
          ))}
          <li className="grid bg-background">
            <span className="flex flex-col items-center justify-center gap-2 scene-glow text-center sm:gap-3">
              {/* Larger than the tools around it, yet its name stays on their line. */}
              <MalhamMark className="-my-1.5 size-11 shrink-0 rounded-xl shadow-sm sm:size-12" />
              <span className="flex flex-col">
                <span className="font-heading text-sm font-semibold">{siteConfig.name}</span>
                <span className="text-xs whitespace-nowrap text-muted-foreground">
                  {integrations.hub}
                </span>
              </span>
            </span>
          </li>
          {tools.slice(4).map((item) => (
            <ToolCell key={item.tool} {...item} />
          ))}
        </ul>
      </div>
    </Section>
  )
}

function ToolCell({ tool, name, brings }: { tool: Tool; name: string; brings: string }) {
  const Mark = MARKS[tool]
  return (
    <li className="flex flex-col items-center justify-center gap-2 bg-background text-center sm:gap-3">
      <Mark className="size-8 shrink-0 sm:size-9" />
      <span className="flex flex-col">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-muted-foreground">{brings}</span>
      </span>
    </li>
  )
}
