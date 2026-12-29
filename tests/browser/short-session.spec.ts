import { test, expect, type Page } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { makeDay, todayKey, todayRoute } from '../../src/core/daily'
import { studies, shortStudy } from '../../src/course/shortSession'
import { loadRig } from '../../src/rigs'
import { digits } from '../../src/rigs/format'

const rail = studies['06-03']
const cases = (p: Page) => p.getByRole('group', { name: 'Choose a case' }).getByRole('button')
const press = (p: Page, name: string) => p.getByRole('button', { name, exact: true }).first().press('Enter')
const answer = (p: Page, name: string) => p.getByRole('radio', { name, exact: true }).press('Space')
const note = (p: Page) => p.getByPlaceholder('Optional field note')
const click = (p: Page, name: string) => p.getByRole('link', { name, exact: true }).first().click()
const planFor = (skill: string) =>
  makeDay(
    'case-' + skill,
    [{ kind: 'trial', skills: [skill], why: 'Check the reading.', sheet: '', minutes: 5, status: '' }],
    'build',
    1000,
  )
async function seed(page: Page, plans: ReturnType<typeof makeDay>[]) {
  await page.goto('/settings')
  await expect(page.getByRole('button', { name: 'Export my work' })).toBeVisible()
  await page.evaluate(
    (rows) =>
      new Promise<void>((resolve, reject) => {
        const open = indexedDB.open('mechanical-mastery-v2', 2)
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
          const db = open.result
          const tx = db.transaction('entries', 'readwrite')
          for (const { key, value } of rows) {
            tx.objectStore('entries').put({
              path: 'guest/' + key,
              record: { key, value, at: 1500, rev: 'saved' },
              pending: false,
            })
          }
          tx.oncomplete = () => {
            db.close()
            resolve()
          }
          tx.onabort = () => reject(tx.error)
        }
      }),
    plans.map((value) => ({ key: todayKey(value.id), value })),
  )
}

test('a keyboard prediction and its changed condition survive two tabs, both readings and a lab trip', async ({
  page: p,
  context,
  browserName,
}) => {
  await p.setViewportSize({ width: 360, height: 760 })
  await p.goto('/today')
  await press(p, '5 minutes')
  await press(p, 'Start this session')
  await expect(p.getByText(rail.prompt, { exact: true })).toBeVisible()
  await expect(p.getByRole('table')).toHaveCount(0)
  await expect(p.getByText(rail.why, { exact: true })).toHaveCount(0)
  await expect(p.getByRole('button', { name: 'Run the first case' })).toBeDisabled()
  await answer(p, rail.other)
  await press(p, 'Run the first case')
  const start = p.url()
  const table = p.getByRole('table', { name: 'Compare recorded trials' })
  await expect(table).toContainText('3.125 mm')
  await expect(table).not.toContainText('0.195 mm')
  await expect(p.getByRole('button', { name: 'Compare with my prediction' })).toBeDisabled()
  await p.reload()
  await cases(p).nth(1).press('Enter')
  await expect(table).toContainText('0.195 mm')
  await expect(p.getByText(rail.why, { exact: true })).toHaveCount(0)
  await press(p, 'Compare with my prediction')
  await expect(p.getByRole('heading', { name: rail.right })).toBeFocused()
  await expect(p.getByText(rail.why, { exact: true })).toBeVisible()
  await p.locator('.quick-next summary').press('Enter')
  await answer(p, rail.follow.other)
  await expect(p.getByText(rail.follow.why, { exact: true })).toHaveCount(0)
  await p.reload()
  await expect(p.getByRole('radio', { name: rail.follow.other })).toBeChecked()
  await press(p, 'Check my answer')
  await expect(p.getByText(rail.follow.why, { exact: true })).toBeVisible()
  const other = await context.newPage()
  await other.goto(start)
  await expect(other.getByText(rail.follow.why, { exact: true })).toBeVisible()
  const line = 'Check the two supports with identical load cells.'
  await note(other).fill(line)
  await expect(note(p)).toHaveValue(line)
  await press(p, 'Keep this run')
  await expect(other.getByRole('link', { name: 'Open saved run' })).toBeVisible()
  await cases(other).first().press('Enter')
  await expect(cases(p).first()).toHaveAttribute('aria-pressed', 'true')
  await press(other, 'Keep this run')
  await expect(p.getByRole('link', { name: 'Open saved run' })).toBeVisible()
  await other.close()
  await p.reload()
  await expect(p.getByRole('button', { name: 'Keep this run' })).toHaveCount(0)
  await click(p, 'Open saved run')
  await expect(p).toHaveURL(/lab\/06-03\?run=.+&at=reading$/)
  await expect(p.locator('main')).toContainText('3.125 mm')
  await click(p, 'Return to the question')
  await expect(p).toHaveURL(start)
  await press(p, 'Finish session')
  await expect(p.getByText('A stopping point.')).toBeVisible()
  await expect(p.locator('main')).toContainText(line)
  for (const v of [rail, rail.follow]) {
    await expect(p.locator('main')).toContainText(v.other)
    await expect(p.locator('main')).toContainText(v.why)
  }
  const links = p.getByRole('link', { name: /Open saved run ·/ })
  await expect(links).toHaveCount(2)
  expect(await links.first().getAttribute('href')).not.toEqual(await links.last().getAttribute('href'))
  if (browserName === 'chromium') {
    const results = await new AxeBuilder({ page: p }).include('main').analyze()
    expect(results.violations.map((v) => v.id)).toEqual([])
  }
  await links.last().click()
  await expect(p.locator('main')).toContainText('0.195 mm')
  await p.reload()
  await expect(p.locator('main')).toContainText('9.375 MPa')
  await click(p, 'Return to the question')
  await expect(p).toHaveURL(start)
  await expect(p.getByText('A stopping point.')).toBeVisible()
  await click(p, 'See evidence')
  await expect(p.locator('main')).toContainText('In progress')
})

test('an earlier session keeps the prediction that was actually offered', async ({ page: p }) => {
  const prior = planFor('06-03')
  prior.trial = { prediction: 'b', opened: true, seen: [0], selected: 0, interpret: false, note: '' }
  await seed(p, [prior])
  await p.goto(todayRoute(prior.id))
  await expect(p.locator('main')).toContainText('Where will the camera dip the most?')
  await expect(p.locator('main')).not.toContainText(rail.prompt)
  await cases(p).last().click()
  await press(p, 'Compare with my prediction')
  await press(p, 'Finish session')
  await p.reload()
  await expect(p.locator('main')).toContainText('Right over a support')
  await expect(p.locator('main')).not.toContainText(rail.prompt)
})

test('all 48 five-minute investigations reveal only the requested readings and retain their units at 320 px', async ({
  page: p,
  browserName,
}) => {
  test.skip(
    browserName !== 'chromium',
    'The narrow inventory runs once. All engines cover keyboard and version changes.',
  )
  test.slow()
  await p.setViewportSize({ width: 320, height: 700 })
  const plans = Object.keys(studies).map(planFor)
  await seed(p, plans)
  for (const plan of plans) {
    const id = plan.tasks[0].skills[0]
    const { study, rows } = shortStudy(await loadRig(id))
    // Load the guest records once, then exercise same-page route changes as
    // well as the cross-page and full reload cases above.
    if (plan === plans[0]) await p.goto(todayRoute(plan.id))
    else
      await p.evaluate((route) => {
        history.pushState({}, '', route)
        window.dispatchEvent(new PopStateEvent('popstate'))
      }, todayRoute(plan.id))
    await expect(p.getByText(study.prompt, { exact: true }), id).toBeVisible()
    await answer(p, study.right)
    await press(p, 'Run the first case')
    await expect(cases(p)).toHaveCount(2)
    await cases(p).last().click()
    await press(p, 'Compare with my prediction')
    await expect(p.getByText(study.why, { exact: true }), id).toBeVisible()
    const table = p.locator('.quick-measures table')
    const values = await table.locator('tbody td').allTextContents()
    const expected = rows[0].readings.flatMap((_, j) =>
      rows.map((row) => {
        const { value, unit, digits: n } = row.readings[j]
        return digits(value, n) + (unit ? ' ' + unit : '')
      }),
    )
    expect(values, id).toEqual(expected)
    for (const row of rows)
      if (row.warning) await expect(p.locator('.quick-limits'), id).toContainText(row.warning)
    await p.locator('.quick-next summary').click()
    await answer(p, 'I don’t know yet')
    await press(p, 'Check my answer')
    await expect(p.getByText(study.follow.why, { exact: true }), id).toBeVisible()
    expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), id).toBeLessThanOrEqual(
      1,
    )
  }
})

test('the notebook opens the measured instant and keeps later lab edits separate', async ({ page: p }) => {
  await p.setViewportSize({ width: 320, height: 670 })
  const plan = planFor('07-01')
  await seed(p, [plan])
  await p.goto(todayRoute(plan.id))
  await answer(p, studies['07-01'].other)
  await press(p, 'Run the first case')
  await cases(p).last().click()
  await press(p, 'Compare with my prediction')
  await cases(p).first().click()
  await press(p, 'Keep this run')
  const path = await p.getByRole('link', { name: 'Open saved run' }).getAttribute('href')
  await press(p, 'Finish session')
  await p.getByText('A stopping point.').waitFor()
  await p.goto('/notebook')
  const entry = p.getByRole('link', { name: /0.20 s.*Saved reading/ })
  await expect(entry).toHaveAttribute('href', path!)
  expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)
  await entry.press('Enter')
  const cursor = p.getByRole('slider', { name: 'Run position', exact: true })
  await expect(cursor).toHaveValue('0.5')
  await expect(p.getByRole('button', { name: 'Play', exact: true }).first()).toBeVisible()
  await cursor.fill('0.65')
  await expect(p.getByText(/You’re viewing a changed setup/)).toBeVisible()
  await p.reload()
  await expect(cursor).toHaveValue('0.65')
  await press(p, 'Restore the recorded reading')
  await expect(cursor).toHaveValue('0.5')
  await click(p, 'Return to the question')
  await expect(p.locator('main')).toContainText(studies['07-01'].other)
  await p.goto('/lab/07-01')
  await expect(cursor).toHaveValue('1')
})
