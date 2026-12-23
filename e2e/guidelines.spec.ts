import { type Page, expect, test } from '@playwright/test'

import { siteConfig } from '@/config/site'

for (const width of [320, 390]) {
  test(`the menu label stays clear of its close button at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    await page.getByRole('button', { name: 'Open Menu' }).click()
    const menu = page.getByRole('dialog', { name: 'Menu', exact: true })
    const label = await menu.getByText(siteConfig.name, { exact: true }).boundingBox()
    const close = await menu.getByRole('button', { name: 'Close', exact: true }).boundingBox()
    expect(label).not.toBeNull()
    expect(close).not.toBeNull()
    expect((label?.x ?? 0) + (label?.width ?? 0) + 12).toBeLessThanOrEqual(close?.x ?? 0)
  })
}

test('mobile controls have generous targets without overflowing the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  const undersized = () =>
    page.locator('a[href], button').evaluateAll((controls) =>
      controls.flatMap((control) => {
        const box = control.getBoundingClientRect()
        if (!box.width || !box.height || control.classList.contains('sr-only')) return []
        return box.width < 44 || box.height < 44
          ? [
              {
                name: control.getAttribute('aria-label') ?? control.textContent,
                width: box.width,
                height: box.height,
              },
            ]
          : []
      }),
    )
  expect(await undersized()).toEqual([])
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await page.getByRole('button', { name: 'Open Menu' }).click()
  await expect(page.getByRole('dialog', { name: 'Menu', exact: true })).toBeVisible()
  expect(await undersized()).toEqual([])
})

test('controls only transition explicit properties', async ({ page }) => {
  await page.goto('/')
  const broad = () =>
    page.locator('a, button').evaluateAll((controls) =>
      controls.flatMap((control) => {
        const style = getComputedStyle(control)
        return style.transitionProperty === 'all' && style.transitionDuration !== '0s'
          ? [control.getAttribute('aria-label') ?? control.textContent]
          : []
      }),
    )
  expect(await broad()).toEqual([])
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Open Menu' }).click()
  await expect(page.getByRole('dialog', { name: 'Menu', exact: true })).toBeVisible()
  expect(await broad()).toEqual([])
})

test('nothing on the page keeps moving by itself', async ({ page }) => {
  await page.goto('/')
  const loops = await page.evaluate(
    () =>
      document
        .getAnimations()
        .filter(
          (animation) => animation.effect?.getTiming().iterations === Number.POSITIVE_INFINITY,
        ).length,
  )
  expect(loops).toBe(0)
})

test('reduced motion stops animation without hiding meaningful content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  expect(
    await page.evaluate(
      () =>
        document.getAnimations().filter((animation) => animation.playState === 'running').length,
    ),
  ).toBe(0)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('the theme shortcut is scoped to its focused control', async ({ page }) => {
  await page.goto('/')
  const theme = () => page.evaluate(() => document.documentElement.classList.contains('dark'))
  const initial = await theme()
  await page.keyboard.press('d')
  expect(await theme()).toBe(initial)
  await page.getByRole('button', { name: 'Toggle Theme' }).focus()
  await page.keyboard.press('d')
  await expect.poll(theme).toBe(!initial)
})

test('the browser theme color follows a manual theme change', async ({ page }) => {
  await page.goto('/')
  const colors = () =>
    page
      .locator('meta[name="theme-color"]')
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('content')))
  const initial = await colors()
  expect(initial.length).toBeGreaterThan(0)
  await page.getByRole('button', { name: 'Toggle Theme' }).click()
  await expect.poll(colors).not.toEqual(initial)
})

const questions = (page: Page) => page.locator('#faq [data-slot="accordion-trigger"]:visible')

test('an expanded FAQ can be shared and restored with Back', async ({ page }) => {
  await page.goto('/')
  await questions(page).nth(1).click()
  expect(new URL(page.url()).hash).toContain('#faq-')
  await page.reload()
  await expect(questions(page).nth(1)).toHaveAttribute('aria-expanded', 'true')
  await questions(page).nth(2).click()
  await page.goBack()
  await expect(questions(page).nth(1)).toHaveAttribute('aria-expanded', 'true')
})

test('a link to a question opens the topic it belongs to', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('tab', { name: 'Billing' }).click()
  await questions(page).nth(1).click()
  const question = await questions(page).nth(1).textContent()
  await page.reload()
  await expect(page.getByRole('tab', { name: 'Billing' })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('button', { name: question ?? '' })).toHaveAttribute(
    'aria-expanded',
    'true',
  )
})

test('the FAQ search finds answers in every topic and can be cleared', async ({ page }) => {
  await page.goto('/')
  const search = page.getByRole('textbox', { name: 'Search Questions' })
  await search.fill('refund')
  await expect(page.getByRole('tab', { name: 'Billing' })).toHaveAttribute('aria-selected', 'true')
  await expect(questions(page)).toHaveCount(1)
  await expect(questions(page).first()).toHaveAttribute('aria-expanded', 'true')

  await search.fill('invoice')
  await expect(page.getByRole('tab', { name: 'Billing 1' })).toBeVisible()

  await search.fill('zebra')
  await expect(questions(page)).toHaveCount(0)
  // The field and the empty state both offer to clear it; either one hands the focus back.
  await page.getByRole('button', { name: 'Clear Search' }).last().click()
  await expect(search).toBeFocused()
  await expect(questions(page)).toHaveCount(4)
})
