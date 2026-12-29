import { expect, test, type Page } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

const panel = (p: Page) => p.getByRole('group', { name: 'Predict one change', exact: true })
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
const results = (p: Page) => panel(p).locator('[data-inspection-result]')
const disclosure = (p: Page) => p.locator('summary', { hasText: 'What would change?' })

async function predict(p: Page, choice: string) {
  const compare = button(p, 'Compare readings')
  await expect(compare).toBeDisabled()
  const radio = panel(p).getByRole('radio', { name: choice, exact: true })
  await radio.press('Space')
  await expect(radio).toBeChecked()
  await expect(results(p)).toHaveCount(0)
  await compare.press('Enter')
  await expect(results(p)).toBeVisible()
  expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)
}

test('compare rail stress at the same position, try a support and keep the working setup', async ({
  page: p,
  browserName,
}) => {
  await p.setViewportSize({ width: 360, height: 780 })
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await p.goto('/lab/06-03')
  await expect(disclosure(p)).toBeVisible()
  await expect(p.locator('[data-inspection]')).toHaveCount(0)
  await button(p, 'Keep as baseline').press('Enter')
  await disclosure(p).press('Enter')
  await expect(panel(p)).toContainText('From Flat to On edge')
  await predict(p, 'Rise')
  await expect(results(p)).toHaveAttribute('data-inspection-result', 'fall')
  await expect(results(p).locator('dd')).toHaveText(['37.5 MPa', '9.375 MPa', '−28.125 MPa'])
  await expect(panel(p)).toContainText('peak stress falls to one quarter')
  if (browserName === 'chromium') {
    const audit = await new AxeBuilder({ page: p })
      .include('[data-inspection]')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze()
    expect(audit.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
  }
  await button(p, 'Try this case').press('Enter')
  await expect(panel(p).getByRole('heading', { name: 'Camera on the roller' })).toBeFocused()
  await predict(p, 'Stay the same')
  await expect(results(p).locator('dd')).toHaveText(['0 MPa', '0 MPa', '0 MPa'])
  await button(p, 'Back to my setup').press('Enter')
  await expect(panel(p).getByRole('heading', { name: 'Your current setup' })).toBeFocused()
  await expect(results(p)).toHaveAttribute('data-inspection-result', 'fall')
  await expect(panel(p).getByRole('radio', { name: 'Rise', exact: true })).toBeChecked()
  await expect(button(p, 'Clear comparison')).toBeVisible()
  const orientation = p.getByRole('combobox', { name: 'Orientation' })
  await expect(orientation).toHaveValue('0')
  await orientation.selectOption('1')
  await expect(results(p)).toHaveCount(0)
  await expect(panel(p)).toContainText('From On edge to Flat')
  await predict(p, 'Rise')
  await expect(results(p).locator('dd')).toHaveText(['9.375 MPa', '37.5 MPa', '+28.125 MPa'])
})

test('opening during playback pauses the lab and zero flow leaves the Darcy factor unavailable', async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 390, height: 800 })
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await p.goto('/lab/10-03')
  const slider = p.getByRole('slider', { name: 'Run position', exact: true })
  await slider.press('Home')
  await button(p, 'Play').press('Enter')
  await expect(button(p, 'Pause')).toBeVisible()
  await disclosure(p).press('Enter')
  await expect(panel(p)).toBeVisible()
  await expect(button(p, 'Play')).toBeVisible()
  await slider.press('Home')
  await predict(p, 'Reading unavailable')
  await expect(results(p).locator('dd')).toHaveText(['Unavailable', 'Unavailable'])
  await expect(panel(p)).toContainText('The pipe loss is still zero')
  await slider.press('End')
  await expect(results(p)).toHaveCount(0)
  await predict(p, 'Rise')
  await expect(panel(p)).toContainText('2,300 < Re < 4,000')
  await expect(results(p).locator('dd')).toHaveCount(3)
})
