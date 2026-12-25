'use client'

import {
  BookOpenIcon,
  CreditCardIcon,
  type LucideIcon,
  SearchIcon,
  SearchXIcon,
  UsersIcon,
  XIcon,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { FaqTopic } from '@/content/faq'
import { faqId, searchTopics } from '@/lib/faq'
import { richText } from '@/lib/rich-text'
import { cn } from '@/lib/utils'

// A topic without an icon here simply shows its label.
const ICONS: Partial<Record<string, LucideIcon>> = {
  general: BookOpenIcon,
  clients: UsersIcon,
  billing: CreditCardIcon,
}

const topicIds = (topic: FaqTopic) => topic.items.map((item) => faqId(item.question))

// Every answer is in the HTML once: the topics share one grid cell and only the current one shows.
export function FaqTopics({
  topics,
  empty,
}: {
  topics: FaqTopic[]
  empty: { title: string; hint: string }
}) {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState(topics[0].id)
  // One open answer per topic, so each topic greets a visitor with its first.
  const [open, setOpen] = useState(() => topics.map((item) => topicIds(item)[0]))
  // While searching, each topic opens its first match until the visitor chooses another.
  const [chosen, setChosen] = useState<Partial<Record<string, string[]>>>({})
  const search = useRef<HTMLInputElement>(null)

  const searching = query.trim() !== ''
  const results = searchTopics(topics, query)
  const total = results.reduce((sum, result) => sum + result.items.length, 0)
  const matches = results.filter((result) => result.items.length > 0)
  const current = matches.find((result) => result.id === topic)?.id ?? matches[0]?.id ?? topic

  useEffect(() => {
    const restore = () => {
      const id = window.location.hash.slice(1)
      const linked = topics.find((item) => topicIds(item).includes(id))
      if (!linked) return
      setQuery('')
      setTopic(linked.id)
      setOpen((ids) => [...ids.filter((other) => !topicIds(linked).includes(other)), id])
    }
    restore()
    window.addEventListener('hashchange', restore)
    window.addEventListener('popstate', restore)
    return () => {
      window.removeEventListener('hashchange', restore)
      window.removeEventListener('popstate', restore)
    }
  }, [topics])

  function searchFor(next: string) {
    setQuery(next)
    setChosen({})
  }

  function toggle(changed: FaqTopic, next: string[]) {
    if (searching) {
      setChosen((answers) => ({ ...answers, [changed.id]: next }))
      return
    }
    const own = topicIds(changed)
    setOpen((ids) => [...ids.filter((id) => !own.includes(id)), ...next])
    // The open answer goes in the address, so it can be shared and Back returns to it.
    const url = new URL(window.location.href)
    url.hash = next.at(-1) ?? 'faq'
    if (url.hash !== window.location.hash) window.history.pushState(null, '', url)
  }

  function clearSearch() {
    searchFor('')
    search.current?.focus()
  }

  return (
    <Tabs value={current} onValueChange={(value) => setTopic(String(value))}>
      <div className="mb-6 flex flex-col items-center gap-5 noscript:hidden">
        <div className="w-full max-w-md">
          <InputGroup>
            <InputGroupAddon>
              <SearchIcon aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupInput
              ref={search}
              value={query}
              onChange={(event) => searchFor(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') searchFor('')
              }}
              enterKeyHint="search"
              autoComplete="off"
              placeholder="Search..."
              aria-label="Search Questions"
            />
            {query && (
              <InputGroupAddon align="inline-end">
                <InputGroupButton size="icon-xs" aria-label="Clear Search" onClick={clearSearch}>
                  <XIcon aria-hidden="true" />
                </InputGroupButton>
              </InputGroupAddon>
            )}
          </InputGroup>
        </div>
        <p role="status" className="sr-only">
          {searching && `${total} matching ${total === 1 ? 'question' : 'questions'}`}
        </p>
        <TabsList aria-label="Topics">
          {results.map((result) => {
            const Icon = ICONS[result.id]
            return (
              <TabsTrigger
                key={result.id}
                value={result.id}
                disabled={matches.length > 0 && result.items.length === 0}
              >
                <span className="flex items-center gap-1.5 px-1 py-1 sm:px-2">
                  {Icon && (
                    <Icon
                      aria-hidden="true"
                      className={cn('size-4', searching && 'max-sm:hidden')}
                    />
                  )}
                  {result.label}
                  {searching && result.items.length > 0 && (
                    <span className="text-muted-foreground tabular-nums">
                      {result.items.length}
                    </span>
                  )}
                </span>
              </TabsTrigger>
            )
          })}
        </TabsList>
      </div>

      {/* The height holds while a search shortens the list, so the page below stays put. */}
      <div className="grid min-h-96 grid-cols-1 content-start border-t noscript:mt-10 noscript:divide-y">
        {results.map((result) => (
          <div
            key={result.id}
            data-current={result.id === current && matches.length > 0}
            className="invisible col-start-1 row-start-1 min-w-0 data-[current=true]:visible noscript:visible noscript:row-auto"
          >
            {/* The first question is already a stop for the keyboard, so the panel is not one too. */}
            <TabsContent keepMounted value={result.id} hidden={false} tabIndex={-1}>
              <Accordion
                hiddenUntilFound
                value={searching ? (chosen[result.id] ?? topicIds(result).slice(0, 1)) : open}
                onValueChange={(next) => {
                  const own = topicIds(result)
                  toggle(
                    result,
                    next.map(String).filter((id) => own.includes(id)),
                  )
                }}
              >
                {result.items.map((item) => (
                  <AccordionItem
                    key={item.question}
                    id={faqId(item.question)}
                    value={faqId(item.question)}
                  >
                    <div className="py-3">
                      <AccordionTrigger>
                        <span className="-my-1 font-heading text-base font-semibold tracking-tight sm:-my-1.5 sm:text-lg">
                          {item.question}
                        </span>
                      </AccordionTrigger>
                    </div>
                    <AccordionContent>
                      <p className="pb-4 text-base leading-relaxed text-pretty text-muted-foreground">
                        {richText(item.answer)}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
          </div>
        ))}
        {matches.length === 0 && (
          <div className="col-start-1 row-start-1 self-center">
            <Empty>
              <EmptyHeader>
                <EmptyMedia>
                  <SearchXIcon aria-hidden="true" className="size-6 text-muted-foreground" />
                </EmptyMedia>
                <EmptyTitle>
                  <span className="wrap-anywhere">
                    {empty.title} “{query.trim()}”
                  </span>
                </EmptyTitle>
                <EmptyDescription>{richText(empty.hint)}</EmptyDescription>
              </EmptyHeader>
              <Button variant="secondary" onClick={clearSearch}>
                Clear Search
              </Button>
            </Empty>
          </div>
        )}
      </div>
    </Tabs>
  )
}
