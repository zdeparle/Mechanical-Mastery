import { expect, test, type Page } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { studies } from '../../src/design/adjustment/cases'

const exercise = (p: Page) =>
  p
    .locator('details')
    .filter({ has: p.locator('#one-change') })
    .first()
const press = (p: Page, name: string) => p.getByRole('button', { name, exact: true }).press('Enter')
const fit = async (p: Page) =>
  expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)

test('a valve setting can work between marks without overwriting a draft or earning a point', async ({
  page: p,
  browserName,
}) => {
  test.setTimeout(70000)
  await p.setViewportSize({ width: 360, height: 770 })
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await p.goto('/challenge/10-04#one-change')
  const section = exercise(p)
  await expect(p.locator('#one-change')).toBeFocused()
  await expect(section.getByRole('heading', { name: 'Between two valve marks' })).toBeVisible()
  const forecast = section.getByLabel('How many marked settings')
  const inspect = section.getByLabel('Test Bypass')
  const setting = p.getByLabel('Bypass conductance value', { exact: true })
  const answer = p.locator('input[name="design-number"]')
  await answer.fill('2.5 m')
  await forecast.selectOption('many')
  await p.reload()
  await expect(forecast).toHaveValue('many')
  await press(p, 'Check the marks')
  await expect(section.getByRole('heading', { name: '0 of 21 marks pass' })).toBeFocused()
  await expect(section.getByText(/prediction was different/)).toBeVisible()
  await expect(inspect).toHaveValue('20')
  await expect(section.getByText(/20% · Needs revision/)).toBeVisible()
  await press(p, '25%')
  await expect(section.getByText(/25% · Needs revision/)).toBeVisible()
  await inspect.fill('101')
  await expect(inspect).toHaveAttribute('aria-invalid', 'true')
  await expect(section.getByRole('button', { name: 'Load this setup on the machine' })).toBeDisabled()
  await inspect.fill('22,0')
  await expect(section.getByText(/22% · Meets the brief/)).toBeVisible()
  await expect(section.getByText(/6.0421 L\/min/)).toBeVisible()
  await expect(setting).toHaveValue('0')
  await expect(answer).toHaveValue('2.5 m')
  await expect(p.getByText(/Total 0\/3/)).toBeVisible()
  await section.locator('summary').filter({ hasText: 'See the readings side by side' }).press('Enter')
  await expect(section.getByRole('table')).toContainText('Test')
  await fit(p)
  if (browserName === 'chromium') {
    const results = await new AxeBuilder({ page: p })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze()
    expect(results.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
  }
  await press(p, 'Load this setup on the machine')
  await expect(setting).toHaveValue('22')
  await expect(answer).toHaveValue('')
  await press(p, 'My settings')
  await section.getByLabel('Control to test').selectOption('speed')
  await forecast.selectOption('unsure')
  await press(p, 'Check the marks')
  await expect(section.getByText(/Passing marks/)).toBeVisible()
  await p.reload()
  await expect(section.getByLabel('Control to test')).toHaveValue('speed')
  await expect(section.getByText(/Your prediction · I don’t know/)).toBeVisible()
  await press(p, 'Case study')
  await expect(inspect).toHaveValue('22,0')
  await press(p, 'Restore my previous setup')
  await expect(setting).toHaveValue('0')
  await expect(answer).toHaveValue('2.5 m')
  await expect(p.getByText(/Total 0\/3/)).toBeVisible()
  await press(p, 'Changed requirement')
  await expect(forecast).toHaveValue('')
  await press(p, 'Brief')
  await expect(inspect).toHaveValue('22,0')
  await press(p, 'Predict again')
  await expect(forecast).toHaveValue('')
  await expect(p.getByText('This brief has feedback or examples available.', { exact: false })).toBeVisible()
  await fit(p)
})

test('all original and revised cases can be opened, checked and inspected on a narrow screen', async ({
  page: p,
  browserName,
}) => {
  test.setTimeout(135000)
  const widths = browserName === 'chromium' ? [360, 768] : browserName === 'webkit' ? [390, 1440] : [320, 768]
  await p.emulateMedia({ reducedMotion: 'reduce', colorScheme: browserName === 'webkit' ? 'dark' : 'light' })
  const problems: string[] = []
  p.on('pageerror', (e) => problems.push(e.message))
  const section = exercise(p)
  let loaded = 0
  for (const [id, pair] of Object.entries(studies)) {
    await p.goto('/challenge/' + id + '#one-change')
    await expect(p.locator('#one-change')).toBeFocused()
    for (const [i, activity] of pair.entries()) {
      await p.setViewportSize({ width: widths[i], height: 800 })
      if (i) await press(p, 'Changed requirement')
      await expect(section.getByRole('heading', { name: activity.title, exact: true })).toBeVisible()
      await section.getByLabel('How many marked settings').selectOption('unsure')
      await press(p, 'Check the marks')
      await expect(section.getByText(activity.lesson, { exact: true })).toBeVisible()
      await expect(section.getByRole('heading', { name: /of [0-9]+ marks/ })).toBeFocused()
      await section.locator('summary').filter({ hasText: 'See the readings side by side' }).press('Enter')
      await expect(section.getByRole('table')).toBeVisible()
      await fit(p)
      loaded++
    }
  }
  expect(loaded).toBe(24)
  expect(problems).toEqual([])
})
