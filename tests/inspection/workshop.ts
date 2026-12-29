/** Optional local guest journey. Requires an already-running workshop.
 * Block external requests, use a temporary profile and capture no media. */
import assert from 'node:assert/strict'
import type { Locator } from 'playwright'
import { base, isolatedPage, launchLocal } from '../rigs/local'
import { loadRig } from '../../src/rigs'
import { cases, contrastFor, inspectChange, type Inspection } from '../../src/inspection/inspect'
import { displayPair, predictions, setting, warnings } from '../../src/inspection/display'

const ids = process.env.MM_INSPECTION_IDS?.split(',') ?? Object.keys(cases)
const browser = await launchLocal()
const errors: string[] = [],
  failed: string[] = []
const page = await isolatedPage(browser, errors)
await page.routeWebSocket('**/*', () => {})
const panel = page.getByRole('group', { name: 'Predict one change', exact: true })
const button = (name: string) => page.getByRole('button', { name, exact: true })
const compare = button('Compare readings')
const slider = page.getByRole('slider', { name: 'Run position', exact: true })
const disclosure = page.locator('summary').filter({ hasText: 'What would change?' })
const current = panel.locator('[data-inspection-result]')

async function fit() {
  for (const width of [320, 360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 880 })
    const bounds = await panel.evaluate((el) => {
      const slots = [el, ...el.querySelectorAll('legend, label, button, dd, dt, summary')]
      return slots
        .filter((n) => n.getBoundingClientRect().width > 0)
        .flatMap((n) => {
          const b = n.getBoundingClientRect()
          if (b.left >= -1 && b.right <= innerWidth + 1 && n.scrollWidth <= n.clientWidth + 1) return []
          return [
            {
              tag: n.tagName,
              text: n.textContent?.slice(0, 120),
              left: b.left,
              right: b.right,
              content: n.scrollWidth,
              box: n.clientWidth,
            },
          ]
        })
    })
    assert.deepEqual(bounds, [], 'Overflow in inspection at ' + width + ' px')
  }
  await page.setViewportSize({ width: 360, height: 810 })
}

/** A local guest attempt may already have a journey, a visit and a saved
 * bench. Starting and comparing predictions must leave every revision alone. */
async function revisions() {
  return page.evaluate(
    () =>
      new Promise<string[]>((resolve, reject) => {
        const request = indexedDB.open('mechanical-mastery-v2')
        request.onerror = () => reject(new Error('Unable to read the temporary profile.'))
        request.onsuccess = () => {
          const db = request.result
          const read = db.transaction('entries', 'readonly').objectStore('entries').getAll()
          read.onerror = () => reject(new Error('Unable to read local revisions.'))
          read.onsuccess = () => {
            db.close()
            resolve(read.result.map((row) => row.path + '@' + row.record.rev).sort())
          }
        }
      }),
  )
}

async function verify(x: Inspection) {
  const pair = displayPair(x)
  await current.waitFor()
  assert.equal(await current.getAttribute('data-inspection-result'), x.outcome)
  assert.deepEqual(await current.locator('dd').allTextContents(), [
    pair.first,
    pair.second,
    ...(pair.change === undefined ? [] : [pair.change]),
  ])
  const copy = await panel.innerText()
  for (const text of [x.basis, x.explanation, x.limit, ...warnings(x).map((w) => w.message)])
    assert.ok(copy.includes(text), text)
}

async function answer(x: Inspection, miss = false) {
  assert.equal(await current.count(), 0)
  assert.ok(await compare.isDisabled())
  const choice = miss ? (x.outcome === 'rise' ? 'fall' : 'rise') : x.outcome
  const radio = panel.getByRole('radio', { name: predictions[choice], exact: true })
  await radio.press('Space')
  assert.ok(await radio.isChecked())
  assert.equal(await current.count(), 0)
  await compare.press('Enter')
  await verify(x)
}

async function apply(field: Locator, x: Inspection) {
  if (x.control.options) await field.selectOption(String(x.to))
  else {
    await field.fill(String(x.to))
    await field.press('Enter')
  }
  assert.equal(Number(await field.inputValue()), x.to)
}

async function run(id: string) {
  const r = await loadRig(id),
    primary = inspectChange(r),
    contrast = contrastFor(r, primary)
  await page.goto(new URL('/lab/' + id, base).href)
  await button('Reset experiment').press('Enter')
  await button('Keep as baseline').press('Enter')
  await disclosure.first().press('Enter')
  await panel.waitFor()
  const field = primary.control.options
    ? page.locator('aside').getByRole('combobox', { name: primary.control.label })
    : page.locator('aside').getByRole('textbox', { name: primary.control.label + ' value', exact: true })
  const fixed = panel.locator('summary').filter({ hasText: 'What stays fixed' })
  await fixed.press('Enter')
  assert.deepEqual(
    await panel.locator('details dd').allTextContents(),
    r.controls.filter((c) => c.key !== primary.control.key).map((c) => setting(c, r.defaults[c.key])),
  )
  const prior = await revisions()
  await answer(primary, true)
  await fit()
  if (process.env.MM_INSPECTION_AXE === '1') {
    const { AxeBuilder } = await import('@axe-core/playwright')
    const axe = await new AxeBuilder({ page })
      .include('[data-inspection]')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze()
    assert.deepEqual(
      axe.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      [],
    )
  }
  await button('Try this case').press('Enter')
  await panel.getByRole('heading', { name: contrast.condition.title, exact: true }).waitFor()
  await answer(contrast.next)
  await fit()
  await button('Back to my setup').press('Enter')
  await verify(primary)
  assert.equal(Number(await field.inputValue()), primary.from)
  assert.equal(Number(await slider.inputValue()), 1)
  assert.ok(await button('Clear comparison').isVisible())
  assert.deepEqual(await revisions(), prior, 'Comparison changed local records')
  await apply(field, primary)
  await answer(inspectChange(r, primary.after.values))
  await slider.press('Home')
  await answer(inspectChange(r, primary.after.values, 0))
  await slider.press('ArrowRight')
  const t = Number(await slider.inputValue())
  assert.ok(t > 0 && t < 0.1)
  await answer(inspectChange(r, primary.after.values, t))
  if (id === '06-03' || id === '10-03') {
    await button('Play').press('Enter')
    await button('Pause here').press('Enter')
    await panel.waitFor()
    assert.equal(await current.count(), 0)
    assert.ok(await compare.isDisabled())
  }
}

try {
  for (const id of ids) {
    try {
      await run(id)
      console.log(
        id,
        'compared both conditions, retained the baseline, and reset predictions on input and time changes',
      )
    } catch (e) {
      failed.push(id)
      console.error(id, e)
    }
  }
} finally {
  await browser.close()
}
assert.deepEqual(errors, [])
assert.deepEqual(failed, [])
