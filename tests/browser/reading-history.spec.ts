import { test, expect } from '@playwright/test'
import { corrections } from '../../src/course/readingHistory'
import { positionKey, responseKey } from '../../src/views/companionState'

test('an edited explanation retains earlier notes and controls, and a changed question starts blank', async ({
  page,
}) => {
  await page.goto('/settings')
  await expect(page.getByRole('button', { name: 'Export my work' })).toBeVisible()
  const oldWrench = corrections['04-01'].previous,
    oldHeat = corrections['11-03'].previous
  const wrench = responseKey('04-01', oldWrench, 4),
    heat = responseKey('11-03', oldHeat, 4)
  const earlier = 'The arm is measured perpendicular to the pull.'
  const reply = 'The polished surface admits less heat.'
  const rows: Record<string, unknown> = {
    [positionKey('04-01', oldWrench)]: { chapter: 4, time: 0 },
    [positionKey('11-03', oldHeat)]: { chapter: 4, time: 0 },
    [wrench]: { answer: earlier, responded: true, original: earlier },
    [heat]: { answer: reply, responded: true },
    ['scene:' + wrench]: {
      values: { length: 0.3, force: 130, angle: 45, couple: -5 },
      t: 0.36,
      view: 'diagram',
      baseline: null,
      baselineTitle: '',
      explode: 0,
      azimuth: 24,
    },
  }
  await page.evaluate(
    (rows) =>
      new Promise<void>((resolve, reject) => {
        const open = indexedDB.open('mechanical-mastery-v2', 2)
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
          const db = open.result
          const tx = db.transaction('entries', 'readwrite')
          for (const [key, value] of Object.entries(rows)) {
            const path = 'guest/' + key
            tx.objectStore('entries').put({
              path,
              record: { key, value, at: 1, rev: 'prior' },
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
    rows,
  )
  await page.goto('/watch/04-01?mode=read')
  const main = page.locator('main#content')
  const field = main.getByRole('textbox')
  await expect(main.getByText('Section 05 of 7')).toBeVisible()
  await expect(field).toHaveValue(earlier)
  const next = 'Measure from the socket center to the line of action.'
  await field.fill(next)
  await main.getByRole('button', { name: 'Try in the lab' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByLabel('Pull magnitude value')).toHaveValue('130')
  await expect(dialog.getByRole('slider', { name: 'Run position', exact: true })).toHaveValue('0.36')
  await dialog.getByRole('button', { name: 'Compare with example' }).click()
  await page.reload()
  await expect(field).toHaveValue(next)
  await main.getByText('Previous edition', { exact: true }).click()
  await expect(main.locator('details[open]').filter({ hasText: earlier })).toHaveCount(1)
  await page.goto('/watch/11-03?mode=read')
  await expect(main.getByText('Section 05 of 6')).toBeVisible()
  await expect(field).toHaveValue('')
  await main.getByText('Earlier question and response', { exact: true }).click()
  const comparison = main.locator('details[open]').filter({ hasText: reply })
  await expect(comparison).toContainText('At a wall temperature of 100 °C')
  await field.fill('I set the wall to 100 °C before comparing.')
  await page.reload()
  await expect(field).toHaveValue('I set the wall to 100 °C before comparing.')
  await main.getByText('Earlier question and response', { exact: true }).click()
  await expect(comparison).toContainText(reply)
  await page.goto('/watch/04-01?mode=read&chapter=1')
  await expect(main.getByText('Section 01 of 7')).toBeVisible()
  await expect(field).toHaveValue('')
})
