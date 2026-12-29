/** Keyboard-only failure, note and recovery paths against a local server.
 * No real user profile, screenshots, external requests or remote sign-in.
 */
import assert from 'node:assert/strict'
import type { Locator } from 'playwright'
import { base, isolatedPage, launchLocal } from '../rigs/local'
import { cases } from '../../src/projects/review'
import { physicalTime } from '../../src/projects/timeline'
import { sensitivity } from '../../src/projects/sensitivity'
import { directionCheck, quantityFeedback, reasoning } from '../../src/projects/feedback'
import type { Case, ProjectKey, Values } from '../../src/projects/types'

const ids = (process.env.MM_PROJECT_IDS?.split(',') ?? ['rover', 'ghost', 'cooling']) as ProjectKey[]
const browser = await launchLocal()
const errors: string[] = []
const page = await isolatedPage(browser, errors)
const button = (name: string) => page.getByRole('button', { name, exact: true })
const link = (name: string) => page.getByRole('link', { name, exact: true })
const heading = (name: string) => page.getByRole('heading', { name, exact: true })
const active = () => page.getByRole('region', { name: 'Design replay', exact: true })
const player = () => active().getByRole('slider', { name: 'Test replay position' })
const statement = () => page.locator('form').filter({ has: heading('Defend your choice') })
const numeric = () => statement().locator('input[maxlength="100"]')
const defense = () => statement().locator('textarea')
const appAddress = (path: string) => new URL(path, base).href
const open = async (path: string) => {
  await page.goto(appAddress(path))
}
const enter = async (x: Locator) => {
  await x.waitFor()
  await x.press('Enter')
}
const verifyWidth = async () => {
  const [screen, width] = await page.evaluate(() => [innerWidth, document.documentElement.scrollWidth])
  assert.ok(width <= screen + 1, `${width} px document at ${screen} px width`)
}
const sizes = async () => {
  const initial = page.viewportSize()!
  for (const width of [320, 360, 390, 768, 840, 1024, 1440]) {
    await page.setViewportSize({ width, height: 880 })
    await verifyWidth()
  }
  await page.setViewportSize(initial)
}
const disclosure = (title: string) => page.locator('summary').filter({ hasText: title })
const atHeading = async (id: string) => {
  await page.waitForFunction((expected) => document.activeElement?.id === expected, id)
  const element = page.locator('#' + id)
  assert.match(await element.evaluate((e) => e.tagName), /^H[2-4]$/)
}
const axe = async () => {
  if (process.env.MM_PROJECT_AXE !== '1') return
  const { AxeBuilder } = await import('@axe-core/playwright')
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  assert.deepEqual(
    result.violations.map((v) => ({ id: v.id, selectors: v.nodes.map((n) => n.target) })),
    [],
  )
}
const type = async (field: Locator, value: string) => {
  await field.focus()
  await field.press('ControlOrMeta+a')
  await field.press('Backspace')
  await field.pressSequentially(value)
  assert.equal(await field.inputValue(), value)
}
const set = async (c: Case, values: Values) => {
  for (const spec of c.controls) {
    if (spec.key.startsWith('test') || !(spec.key in values)) continue
    const proposed = String(values[spec.key])
    const input = spec.options
      ? page.locator('aside').getByRole('combobox', { name: new RegExp(spec.label) })
      : page.getByRole('textbox', { name: spec.label + ' value', exact: true })
    const old = await input.inputValue()
    if (Number(old) === Number(proposed)) continue
    if (spec.options) {
      // Cycle the matching initial. On macOS an arrow can open a system
      // picker outside headless automation instead of selecting an option.
      await input.focus()
      const letter = spec.options[Number(proposed)][0].toLowerCase()
      for (let n = 0; n < spec.options.length; n++) {
        await input.press(letter)
        if ((await input.inputValue()) === proposed) break
      }
      await input.press('Tab')
    } else {
      await type(input, proposed)
      await input.press('Enter')
    }
    assert.equal(Number(await input.inputValue()), Number(proposed), c.id + ' ' + spec.label)
  }
}
const select = async (i: number) => {
  const opt = statement().getByRole('radio').nth(i)
  await opt.press('Space')
  assert.ok(await opt.isChecked())
}
const submit = async (changed = false) => enter(button(changed ? 'Submit revised design' : 'Submit design'))
const grade = async (points: number, total: number) => {
  await heading(points + ' / ' + total + ' points').waitFor()
  await verifyWidth()
  const run = new URL(page.url()).searchParams.get('run')
  assert.ok(run)
  return run
}
const shelf = async (id: string, run: string, compare = false) => {
  await enter(link('Project shelf'))
  await heading('Project shelf').waitFor()
  const target =
    '/projects/' +
    id +
    '?run=' +
    run +
    (compare ? '&compare=first#project-comparison' : '&at=decision#project-replay')
  const item = page.locator('a[href="' + target + '"]')
  await enter(item)
  await atHeading(compare ? 'project-comparison' : 'project-replay')
  assert.equal(page.url(), appAddress(target))
}
const trial = {
  rover: {
    wrong: '1800 W',
    numerical: '2250 W',
    changed: '1875 W',
    second: { section: 2 },
    final: { section: 0 },
    note: 'At 2 mm the alignment allowance runs out.',
    defense: 'The heavier cut reduces sag but adds rail mass. Check wheel contact.',
    revised: 'At fixed speed less line pull frees the lightest cut. Verify the entry motion.',
  },
  ghost: {
    wrong: '12000 N',
    numerical: '16000 N',
    changed: '0.07118 kHz',
    second: { fitHz: 100.65, fitZ: 2, mass: 0.19, stiffness: 90, profile: 2, delay: 4.57, probe: 8 },
    final: { fitHz: 100.7, fitZ: 2, mass: 0.15, stiffness: 74, profile: 1, delay: 6, probe: 14 },
    note: 'The calibration drifts before I change the drive.',
    defense: 'The weighted split costs 4.57 ms but damps the ringing. Verify the clock.',
    revised: 'Equal steps barely fit 19 ms. Check the top face before the return.',
  },
  cooling: {
    wrong: '200 K/kW',
    numerical: '700 K/kW',
    changed: '0.2 K/W',
    second: { repair: 1, speed: 11 },
    final: { repair: 2, speed: 18 },
    note: 'The surviving interface drop pushes the module above 55 C.',
    defense: 'Reseating and extra flow buy room for more heat at higher fan power.',
    revised: 'Lower flow reveals a blocked inlet. Restoring it lets me reduce fan power.',
  },
}
async function recover(id: ProjectKey) {
  const c = cases[id](),
    changed = cases[id](true)
  const sample = trial[id]
  const first = c.run(c.start)
  const wrong = (first.test.answer + 1) % 3
  await open('/lesson/06-03')
  await enter(link('Open full workshop'))
  await enter(page.locator('main a[href="/lab"]').first())
  await enter(link('Take on a design project'))
  await enter(page.locator('a[href="/projects/' + id + '"]').first())
  await heading('Defend your choice').waitFor()
  const group = active().getByRole('group', { name: 'Test replay', exact: true })
  assert.notEqual(await group.evaluate((e) => getComputedStyle(e).position), 'absolute')
  await verifyWidth()
  await select(wrong)
  await type(numeric(), '-1')
  await page.getByText(directionCheck(first.test), { exact: true }).waitFor()
  await type(numeric(), '123 kg')
  await submit()
  await statement().getByRole('alert').waitFor()
  assert.equal(new URL(page.url()).searchParams.has('run'), false)
  await type(numeric(), sample.wrong)
  await type(defense(), 'First attempt')
  await player().press('Home')
  await player().press('ArrowRight')
  const saved = await player().getAttribute('aria-valuetext')
  await submit()
  const initial = await grade(0, 4)
  assert.equal(await player().getAttribute('aria-valuetext'), saved)
  await page.getByText(reasoning(c, wrong), { exact: true }).waitFor()
  await page.getByText(quantityFeedback(c, first, sample.wrong), { exact: true }).waitFor()
  await heading(first.decision.title).waitFor()
  await enter(disclosure('Work through the calculation'))
  await page.getByText(first.test.calculation, { exact: true }).waitFor()
  await enter(disclosure('Check my submitted settings'))
  await page.getByText(sensitivity(c, c.start).steps[1], { exact: true }).waitFor()
  await enter(disclosure('How the model works'))
  await sizes()

  await shelf(id, initial, true)
  await page.getByText(/This is your first submission/).waitFor()
  await shelf(id, initial)
  const moment = physicalTime(first, first.decision.at)
  assert.equal(await player().getAttribute('aria-valuetext'), moment)
  assert.equal(await button('Pause').count(), 0)
  await sizes()
  const note = active().getByRole('textbox', { name: 'Why did this trial fail?' })
  await type(note, sample.note)
  await enter(button('Show noted frame'))
  await player().press('End')
  await enter(button('Replay noted moment'))
  const clip = active().getByRole('status').filter({ hasText: 'Short replay' })
  await clip.waitFor()
  await clip.waitFor({ state: 'hidden', timeout: 12500 })
  assert.equal(await button('Pause').count(), 0)
  await enter(button('Show noted frame'))
  assert.equal(await player().getAttribute('aria-valuetext'), moment)
  await enter(button('Reverse replay'))
  assert.equal(await button('Reverse replay').getAttribute('aria-pressed'), 'true')
  await player().press('End')
  await enter(button('Play'))
  await page.waitForFunction(
    () => Number(document.querySelector<HTMLInputElement>('[aria-label="Test replay position"]')?.value) < 1,
  )
  await enter(button('Pause'))
  assert.ok(Number(await player().inputValue()) < 1)
  await enter(button('Reverse replay'))
  await open('/notebook')
  const fold = page
    .locator('details')
    .filter({ hasText: 'Replay · ' + c.title })
    .first()
  await enter(fold.locator('summary'))
  assert.equal(await fold.locator('textarea').inputValue(), sample.note)
  await enter(fold.getByRole('link', { name: 'Open the original page' }))
  await atHeading('project-replay')
  assert.equal(await player().getAttribute('aria-valuetext'), moment)
  assert.equal(await note.inputValue(), sample.note)
  await verifyWidth()
  await axe()

  await enter(button('Edit a copy'))
  await heading('Defend your choice').waitFor()
  await set(c, sample.second)
  await select(first.test.answer)
  await type(numeric(), sample.numerical)
  await type(defense(), sample.defense)
  await statement().getByRole('checkbox').press('Space')
  assert.ok(await statement().getByRole('checkbox').isChecked())
  await page.reload()
  await heading('Defend your choice').waitFor()
  assert.ok(await statement().getByRole('checkbox').isChecked())
  assert.equal(await defense().inputValue(), sample.defense)
  await submit()
  const points = id === 'ghost' ? 4 : 3.5
  const second = await grade(points, 4)
  await page.getByText(/Supported \/ Attempt 2/).waitFor()
  assert.notEqual(second, initial)
  await shelf(id, second, true)
  const comparison = page.getByRole('region', { name: 'Compare designs', exact: true })
  assert.equal(await comparison.locator('thead th').count(), 3)
  await comparison.getByText(/Your earlier design missed a physical limit/).waitFor()
  await enter(comparison.locator('summary').filter({ hasText: 'Compare the reasoning' }))
  await comparison.getByText(sample.defense, { exact: true }).waitFor()
  await comparison.getByText('First attempt', { exact: true }).waitFor()
  await verifyWidth()
  await axe()
  await enter(button('Try the changed brief'))
  await heading('Defend your choice').waitFor()
  assert.equal(await numeric().inputValue(), '')
  assert.equal(await comparison.locator('thead th').count(), 4)
  await set(changed, sample.final)
  await enter(disclosure('Use the readings in your explanation'))
  assert.equal(await statement().locator('thead th').count(), 4)
  await sizes()
  await select(changed.run(changed.start).test.answer)
  await type(numeric(), sample.changed)
  await type(defense(), sample.revised)
  await statement().getByRole('checkbox').press('Space')
  await submit(true)
  const latest = await grade(points + 1, 5)
  await page.getByText(/Changed brief \/ No worked help recorded \/ Attempt 1/).waitFor()
  await page.getByText(/The original used worked help/).waitFor()
  await enter(disclosure('Check my submitted settings'))
  await page
    .getByText(sensitivity(changed, { ...changed.start, ...sample.final }).steps[1], { exact: true })
    .waitFor()
  await shelf(id, latest, true)
  await comparison
    .getByText(/First submission/)
    .first()
    .waitFor()
  assert.equal(await comparison.locator('thead th').count(), 4)
  await enter(link('Compare with the linked original'))
  await atHeading('project-comparison')
  assert.equal(new URL(page.url()).searchParams.get('compare'), second)
  assert.equal(await comparison.locator('thead th').count(), 4)
  await enter(comparison.locator('summary').filter({ hasText: 'Compare the reasoning' }))
  await comparison.getByText(sample.defense, { exact: true }).waitFor()
  await comparison.getByText(sample.revised, { exact: true }).waitFor()
  await sizes()
  await axe()

  await open('/projects/' + id + '?run=' + initial + '&compare=first#project-comparison')
  await atHeading('project-comparison')
  await enter(link('Compare the first and latest reviews'))
  await atHeading('project-comparison')
  assert.equal(new URL(page.url()).searchParams.get('run'), latest)
  await enter(link('Return to current draft'))
  await heading('Defend your choice').waitFor()
  assert.equal(await defense().inputValue(), sample.revised)
  assert.equal(await numeric().inputValue(), sample.changed)
  assert.deepEqual(errors, [])
  console.log(
    browser.browserType().name(),
    id,
    'keyboard failure, bounded replay, exact note, repair, defensible alternative, revision and shelf comparison passed',
  )
}
try {
  for (const id of ids) await recover(id)
} catch (e) {
  console.error(page.url(), errors)
  throw e
} finally {
  await browser.close()
}
