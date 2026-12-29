import { test, expect, type Page } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

const panel = (p: Page) => p.getByRole('group', { name: 'Added mass test', exact: true })
const disclosure = (p: Page) => p.locator('summary', { hasText: 'Repeat with a 50 g mass' })
const action = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
const slider = (p: Page, name: string) => p.getByRole('slider', { name, exact: true })
const reference = (p: Page) => p.getByRole('combobox', { name: 'Reference', exact: true })
const table = (p: Page) => panel(p).getByRole('table', { name: /Current controls/ })
const check = (p: Page) => action(p, 'Check the repeat')
const compare = (p: Page) => panel(p).getByRole('status', { name: 'Frequency result' })
const mass = (p: Page) => panel(p).getByRole('status', { name: 'Mass estimate' })
async function width(p: Page) {
  expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)
}
async function predict(p: Page, answer: string) {
  const radio = panel(p).getByRole('radio', { name: answer, exact: true })
  await radio.press('Space')
  await expect(radio).toBeChecked()
  await expect(compare(p)).toBeEmpty()
  await expect(table(p)).toHaveCount(0)
  await check(p).press('Enter')
  await expect(compare(p)).toContainText('90.0172 Hz')
  await expect(compare(p)).toContainText('91.8728 Hz')
}

test('07-03 · predict by keyboard before the repeat, then compare a preset at an unsampled instant', async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 320, height: 700 })
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await p.goto('/lab/07-03')
  await expect(disclosure(p)).toBeVisible()
  await expect(panel(p)).toHaveCount(0)
  await action(p, 'Keep as baseline').press('Enter')
  await slider(p, 'Run position').press('Home')
  await action(p, 'Play').press('Enter')
  await expect(action(p, 'Pause')).toBeVisible()
  await disclosure(p).press('Enter')
  await expect(action(p, 'Play')).toBeVisible()
  await expect(check(p)).toBeDisabled()
  await expect(panel(p)).not.toContainText('90.0172')
  await expect(reference(p)).toHaveValue('0')
  await predict(p, 'The frequencies still match')
  await expect(compare(p)).toContainText('unequal heads')
  await predict(p, 'A rings faster')
  await expect(compare(p)).toContainText('softer spring')
  await predict(p, 'B rings faster')
  await expect(compare(p)).toContainText('Yes.')
  await slider(p, 'Run position').fill('0.333')
  await expect(panel(p).getByRole('heading', { name: 'Your controls at 39.96 ms' })).toBeVisible()
  await expect(table(p).getByRole('cell')).toHaveText([
    '0.2',
    '0.25',
    '0.02',
    '0.017889',
    '100.6383',
    '90.0172',
    '0.23974',
    '−0.22155',
    '0.00000',
    '0.00000',
  ])
  await panel(p).locator('summary', { hasText: 'Compare the mass slider' }).press('Enter')
  await expect(panel(p)).toContainText('90.0136 Hz')
  await width(p)
  await p.locator('summary', { hasText: 'Load a preset' }).press('Enter')
  await action(p, 'Same ratio').press('Enter')
  await expect(reference(p)).toHaveValue('1')
  await reference(p).selectOption('0')
  await slider(p, 'Run position').fill('0.333')
  await expect(table(p).getByRole('cell')).toHaveText([
    '0.25',
    '0.3',
    '0.02',
    '0.018257',
    '100.6383',
    '91.8728',
    '0.23974',
    '−0.12888',
    '0.00000',
    '0.09308',
  ])
  await expect(panel(p)).toContainText('repeat separates')
  await slider(p, 'Toolhead mass').press('End')
  await expect(table(p).getByRole('cell').nth(1)).toHaveText('0.55')
  await expect(slider(p, 'Toolhead mass')).toHaveValue('0.5')
  await expect(action(p, 'Clear comparison')).toBeVisible()
  await expect(reference(p)).toHaveValue('0')
  await expect(slider(p, 'Run position')).toHaveValue('0.333')
  await width(p)
  await disclosure(p).press('Enter')
  await disclosure(p).press('Enter')
  await expect(table(p).getByRole('cell').nth(1)).toHaveText('0.55')
})

test('07-03 · a sampled crest can suggest the other mass, and a new interval needs a fresh decision', async ({
  page: p,
  browserName,
}) => {
  await p.setViewportSize({ width: 360, height: 800 })
  await p.goto('/lab/07-03')
  await disclosure(p).press('Enter')
  await predict(p, 'B rings faster')
  await slider(p, 'Release offset').press('End')
  await expect(panel(p)).toContainText('Match that first sample')
  await panel(p).locator('summary', { hasText: 'Can the samples' }).press('Enter')
  const select = panel(p).getByRole('combobox', { name: 'Count from release' })
  const crests = panel(p).getByRole('table', { name: 'Positive crests sampled on head A' })
  const rates = panel(p).getByRole('table', { name: /Decay and frequency/ })
  await expect(crests.getByRole('cell')).toHaveText(['10.00', '11.00', '0.352472', '0.356790'])
  await expect(mass(p)).toBeEmpty()
  await expect(rates).toHaveCount(0)
  await action(p, '0.20 kg').press('Enter')
  await expect(mass(p)).toContainText('0.2380 kg, closer to 0.25 kg')
  await expect(panel(p)).toContainText('93.99 kN/m')
  await action(p, '0.25 kg').press('Enter')
  await expect(mass(p)).toContainText('Yes.')
  await select.selectOption('4')
  await expect(mass(p)).toBeEmpty()
  await expect(rates).toHaveCount(0)
  await expect(crests.getByRole('cell')).toHaveText(['39.75', '44.50', '0.241944', '0.254971'])
  await action(p, '0.20 kg').press('Enter')
  await expect(mass(p)).toContainText('0.1973 kg, closer to 0.20 kg')
  await select.selectOption('8')
  await expect(mass(p)).toBeEmpty()
  await action(p, '0.20 kg').press('Enter')
  await expect(mass(p)).toContainText('0.2030 kg, closer to 0.20 kg')
  await expect(panel(p)).toContainText('81.17 kN/m')
  await expect(slider(p, 'Release offset')).toHaveValue('0.8')
  await expect(reference(p)).toHaveValue('0')
  await width(p)
  if (browserName === 'chromium') {
    const audit = await new AxeBuilder({ page: p })
      .include('[aria-label="Added mass test"]')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze()
    expect(audit.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
  }
  await p.goto('/lab/07-02')
  await expect(slider(p, 'Pulley pitch radius')).toBeVisible()
  await expect(disclosure(p)).toHaveCount(0)
})
