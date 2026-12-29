import { test, expect, type Page } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { cases } from '../../src/course/faults'

const press = (p: Page, name: string) => p.getByRole('button', { name, exact: true }).press('Enter')
const loss = 'What if a channel failed?'
const openLoss = (p: Page) => p.locator('summary').filter({ hasText: loss }).press('Enter')
const choose = async (p: Page, name: string) => {
  await p.getByRole('radio', { name, exact: true }).press('Space')
  await press(p, 'Check my choice')
}

test('The pulley explanation waits for an independent measurement and reports the rejected alternative', async ({
  page: p,
}) => {
  await p.goto('/practice/fault?case=s07-02')
  const explanation = p.getByText(cases['07-02'][4], { exact: true })
  const pick = p.getByRole('checkbox')
  await press(p, 'Read the second channel')
  await pick.nth(0).check()
  await pick.nth(1).check()
  await press(p, 'Check the evidence')
  await expect(p.getByRole('heading', { name: 'One more measurement' })).toBeVisible()
  await expect(explanation).toHaveCount(0)
  await expect(p.locator('summary').filter({ hasText: loss })).toHaveCount(0)
  await p.getByRole('combobox').selectOption('mass')
  await press(p, 'Inspect the record')
  await expect(p.getByText('Toolhead mass · 0.2 kg', { exact: true })).toBeVisible()
  await expect(explanation).toHaveCount(0)
  await p.reload()
  await p.getByRole('radio').last().check()
  await press(p, 'Confirm the cause')
  await expect(explanation).toBeVisible()
  await expect(p.getByText(/Trial A would require 0.3 kg/)).toBeVisible()
  await openLoss(p)
  await choose(p, 'Recover · Head acceleration')
  await expect(p.getByText(/Inspect a setup value directly/)).toBeVisible()
  await choose(p, 'Inspect · Toolhead mass')
  await expect(p.getByText(/0.3 kg in A and 0.2 kg in B/)).toBeVisible()
  await p.reload()
  await expect(p.getByRole('heading', { name: 'Case closed' })).toBeVisible()
  await openLoss(p)
  await expect(p.getByRole('button', { name: 'Check my choice' })).toBeDisabled()
})

test('A lost camera reading may be essential or redundant. Switch channels without changing the diagnosis', async ({
  page: p,
  browserName,
}) => {
  await p.setViewportSize({ width: 320, height: 760 })
  await p.goto('/practice/fault?case=s06-03')
  await p.getByRole('checkbox').first().press('Space')
  await press(p, 'Read the second channel')
  await press(p, 'Check the evidence')
  await openLoss(p)
  await choose(p, 'No extra reading')
  await expect(p.getByText('The trials still tie.')).toBeVisible()
  await choose(p, 'Recover · Pin reaction')
  await expect(p.getByText(/75.00 N in A and 25.00 N in B/)).toBeVisible()
  await p.getByRole('combobox', { name: 'Surviving channel' }).selectOption('1')
  await expect(p.getByRole('button', { name: 'Check my choice' })).toBeDisabled()
  await choose(p, 'Inspect · Orientation')
  await expect(p.getByText('You can stop one step earlier.')).toBeVisible()
  await choose(p, 'No extra reading')
  await expect(p.getByText('That reading is enough.')).toBeVisible()
  await expect(p.getByText(/Only A gives 75.00 N/)).toBeVisible()
  await expect(p.getByRole('heading', { name: 'Case closed' })).toBeVisible()
  expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)
  if (browserName === 'chromium') {
    const scan = await new AxeBuilder({ page: p })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze()
    expect(scan.violations.map((v) => [v.id, v.nodes[0].target, v.nodes[0].failureSummary])).toEqual([])
  }
})

test('A field note alone keeps the same manual record in Previous cases', async ({ page: p }) => {
  await p.goto('/practice/fault?case=s02-04')
  const unknown = p.getByRole('row', { name: /Unknown/ })
  await expect(unknown).toContainText('2.5000 m')
  const note = 'Check the requested area before the limits.'
  await p.getByRole('textbox').fill(note)
  await p.goto('/practice/fault?case=s01-01')
  await p.getByRole('link', { name: cases['02-04'][0] }).click()
  await expect(unknown).toContainText('2.5000 m')
  await expect(p.getByRole('textbox')).toHaveValue(note)
  await expect(p.getByRole('button', { name: 'Read the second channel' })).toBeVisible()
})
