import { test, expect, type Page } from '@playwright/test'
import { corrections } from '../../src/course/readingHistory'
import { positionKey, responseKey } from '../../src/views/companionState'

// The test uses Playwright's fresh guest store. Seed records from editions
// predating the current course without relying on an account or a backend.
async function prior(page: Page, records: Record<string, unknown>) {
  await page.goto('/watch/01-01?mode=read&chapter=2')
  await expect(page.locator('main #watch-heading')).toBeVisible()
  await page.evaluate(
    (entries) =>
      new Promise<void>((resolve, reject) => {
        const open = indexedDB.open('mechanical-mastery-v2', 2)
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
          const db = open.result
          const tx = db.transaction('entries', 'readwrite')
          for (const [key, value] of Object.entries(entries)) {
            tx.objectStore('entries').put({
              path: 'guest/' + key,
              record: { key, value, at: 1, rev: 'oldedition' },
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
    records,
  )
}
const bench = (values: Record<string, number>) => ({
  values,
  t: 0.36,
  view: 'diagram',
  baseline: null,
  baselineTitle: '',
  explode: 0,
  azimuth: 24,
})

test('A skipped edition retains the original experiment. A changed prompt stays independent.', async ({
  page,
}) => {
  const old = corrections['04-01'].older![0].previous
  const wrench = responseKey('04-01', old, 4)
  const thermal = responseKey('11-03', corrections['11-03'].previous, 4)
  await prior(page, {
    [positionKey('04-01', old)]: { chapter: 4, time: 0 },
    [wrench]: { answer: 'The force crosses the handle.', responded: false },
    ['scene:' + wrench]: bench({ angle: 45, length: 0.3, force: 130, couple: -5 }),
    [thermal]: { answer: 'Look at the outward sign.', original: 'Check the wall first.', responded: true },
    ['scene:' + thermal]: bench({ emissivity: 0.3, surroundings: 100, surface: 80, area: 200 }),
  })
  const main = page.locator('main')
  const modal = page.getByRole('dialog')
  await page.goto('/watch/04-01?mode=read')
  await expect(main.getByText('Section 05 of 7')).toBeVisible()
  await expect(main.getByRole('textbox')).toHaveValue('The force crosses the handle.')
  await main.getByRole('button', { name: 'Try in the lab' }).click()
  await expect(modal.getByLabel('Pull magnitude value')).toHaveValue('130')
  await expect(modal.getByLabel('Run position')).toHaveValue('0.36')
  await page.goto('/watch/11-03?mode=read&chapter=5')
  await expect(main.getByRole('textbox')).toHaveValue('')
  await main.getByText('Earlier question and response', { exact: true }).click()
  await expect(main.locator('details[open]')).toContainText('Look at the outward sign.')
  await expect(main.locator('details[open]')).toContainText('Check the wall first.')
  await main.getByRole('button', { name: 'Try in the lab' }).click()
  await expect(modal.getByLabel('Wall temperature value')).toHaveValue('25')
  await expect(modal.getByLabel('Run position')).toHaveValue('1')
})

test('A saved bracket depth uses its original units and a broken lab draft can restart without losing the prediction', async ({
  page,
}) => {
  const old = corrections['06-03'].previous
  const bracket = responseKey('06-03', old, 9)
  const wrench = responseKey('04-01', corrections['04-01'].current, 4)
  await prior(page, {
    [positionKey('06-03', old)]: { chapter: 9, time: 0 },
    ['scene:' + bracket]: 13,
    [wrench]: { answer: 'Watch the sign of the arm.', responded: false },
    ['scene:' + wrench]: 13,
  })
  const main = page.locator('main')
  const modal = page.getByRole('dialog')
  await page.goto('/watch/06-03?mode=read')
  await expect(main.getByText('Section 10 of 10')).toBeVisible()
  await main.getByRole('button', { name: 'Try in the lab' }).click()
  await expect(modal.getByLabel('Vertical depth value')).toHaveValue('13')
  await page.goto('/watch/04-01?mode=read&chapter=5')
  await main.getByRole('button', { name: 'Try in the lab' }).click()
  await expect(modal.getByRole('alert')).toContainText('saved settings')
  await modal.getByRole('button', { name: 'Restart from the example' }).click()
  await expect(modal.getByLabel('Pull magnitude value')).toHaveValue('100')
  await modal.getByRole('button', { name: 'Compare with example' }).click()
  await expect(main.getByRole('textbox')).toHaveValue('Watch the sign of the arm.')
})
