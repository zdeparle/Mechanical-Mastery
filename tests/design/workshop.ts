/** Local integration test. Run with a dev server at MM_TEST_URL.
 * Uses a fresh profile and blocks all outside requests and service workers.
 * MM_DESIGN_IDS may limit checks to e.g. 01-04,11-04. */
import assert from 'node:assert/strict'
import type { Locator } from 'playwright'
import { base, isolatedPage, launchLocal } from '../rigs/local'
import { loadRig, type Rig, type Values, type Control } from '../../src/rigs'
import { evaluate, type Evaluation } from '../../src/design/evaluate'
import { transfer, margins, remaining } from '../../src/design/conditions'

const ids = process.env.MM_DESIGN_IDS
  ? process.env.MM_DESIGN_IDS.split(',')
  : Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0') + '-04')
const browser = await launchLocal()
const errors: string[] = [],
  failures: string[] = []
const page = await isolatedPage(browser, errors)
// A shared dev server can otherwise hot-reload this temporary tab in the
// middle of a keyboard gesture while a different chapter is being edited.
await page.routeWebSocket('**/*', () => {})
page.setDefaultTimeout(5500)
const button = (name: string) => page.getByRole('button', { name, exact: true })
const link = (name: string) => page.getByRole('link', { name, exact: true })
const choice = page.locator('select[name=design-choice]')
const numeric = page.locator('input[name=design-number]')
const probe = page.locator('select[name=design-probe]')
const note = page.getByRole('textbox', { name: 'Which assumption is most likely to fail?', exact: true })
const position = page.getByRole('slider', { name: 'Saved run position', exact: true })
const save = button('Test & save design')
const field = (c: Control) =>
  c.options
    ? page.locator('aside').getByRole('combobox', { name: c.label })
    : page.locator('aside').getByRole('textbox', { name: c.label + ' value', exact: true })
const status = async (text: string) => page.getByRole('status').filter({ hasText: text }).first().waitFor()
const visible = async (text: string) => page.getByText(text, { exact: false }).first().waitFor()
async function fit() {
  for (const width of [320, 390, 768, 1024]) {
    await page.setViewportSize({ width, height: 880 })
    const [screen, total] = await page.evaluate(() => [innerWidth, document.documentElement.scrollWidth])
    assert.ok(total <= screen + 1, 'page width ' + total + ' px for ' + screen + ' px viewport')
    for (const el of [choice, numeric, probe]) {
      const box = await el.boundingBox()
      assert.ok(box && box.x >= -1 && box.x + box.width <= width + 1 && box.width > 80, JSON.stringify(box))
    }
  }
  await page.setViewportSize({ width: 320, height: 880 })
}
async function type(entry: Locator, value: string) {
  await entry.fill(value)
  await entry.press('Tab')
  assert.equal(await entry.inputValue(), value)
}
async function setup(r: Rig, v: Values) {
  for (const c of r.controls) {
    const el = field(c)
    const s = String(v[c.key])
    if ((await el.inputValue()) === s) continue
    if (c.options) await el.selectOption(s)
    else await type(el, s)
  }
  for (const c of r.controls) assert.equal(Number(await field(c).inputValue()), v[c.key], c.label)
}
async function checkAnswer(e: Evaluation, phrase: string) {
  assert.equal(await choice.inputValue(), e.preferred)
  assert.equal(await numeric.inputValue(), String(e.quantity.target) + ' ' + e.quantity.unit)
  assert.equal(await probe.inputValue(), e.probe.correct)
  assert.equal(await note.inputValue(), phrase)
}
async function attempt(r: Rig, revised: boolean) {
  const c = r.challenge!,
    values = revised ? c.alternate : c.answer
  if (revised) {
    await button('Changed requirement').press('Enter')
    await button('Apply required settings').press('Enter')
    const carried = transfer(r, c.answer, true)
    for (const key of r.controls)
      assert.equal(Number(await field(key).inputValue()), carried[key.key], key.label)
  }
  await page
    .locator('header')
    .getByText(revised ? c.twist : c.brief, { exact: true })
    .waitFor()
  await setup(r, values)
  const e = evaluate(r, values, revised)
  const phrase = 'Check ' + r.id + ' ' + (revised ? 'revised' : 'original')
  await page.locator('summary').filter({ hasText: 'Compare full-run readings' }).press('Enter')
  await page.getByText('Full-run readings at the final position', { exact: true }).waitFor()
  if (!revised) {
    await choice.selectOption('reject')
    await type(numeric, '1'.repeat(70) + ' J/K')
    await probe.selectOption(e.probe.correct === 'a' ? 'b' : 'a')
    await save.press('Enter')
    await status(e.a.reason)
    await visible('Evidence checks · 0/3')
    await visible('Check the unit for')
    await fit()
  }
  await choice.selectOption(e.preferred)
  await type(numeric, String(e.quantity.target) + ' ' + e.quantity.unit)
  await probe.selectOption(e.probe.correct)
  await type(note, phrase)
  await page.reload()
  await choice.waitFor()
  await checkAnswer(e, phrase)
  await save.press('Enter')
  await status(e.a.reason)
  await visible('Evidence checks · 3/3')
  await visible(revised ? 'Total 3/3.' : 'Total 2/3.')
  const details = page.locator('summary').filter({ hasText: 'Check the numerical margins' })
  await details.press('Enter')
  const numbers = page.getByRole('region', { name: 'Margins against the brief' })
  await numbers.waitFor()
  assert.deepEqual(
    await numbers.locator('tbody td:first-of-type').allTextContents(),
    margins(r.id, e.a, revised).map(remaining),
  )
  assert.deepEqual(
    await numbers.locator('tbody td:last-of-type').allTextContents(),
    margins(r.id, e.b, revised).map(remaining),
  )
  if (process.env.MM_DESIGN_AXE === '1') {
    const { AxeBuilder } = await import('@axe-core/playwright')
    const report = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    assert.deepEqual(
      report.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      [],
    )
  }
  await fit()
  const replay = link('Replay this submission')
  const compare = link('Compare this submission with the first design')
  const path = await replay.getAttribute('href')
  assert.ok(path?.endsWith('#design-replay'))
  if (!revised) {
    const pathCompare = await compare.getAttribute('href')
    await button('Try B and keep A as a baseline').press('Enter')
    await page.waitForFunction(() => document.activeElement?.id === 'working-design')
    await visible('The draft has changed.')
    assert.equal(await numeric.inputValue(), '')
    assert.equal(await page.getByText('Evidence checks · 3/3', { exact: true }).count(), 0)
    for (const c of r.controls) assert.equal(Number(await field(c).inputValue()), e.b.values[c.key], c.label)
    await setup(r, values)
    await checkAnswer(e, phrase)
    assert.ok(pathCompare?.endsWith('#design-comparison'))
  }
  await compare.press('Enter')
  await page.waitForFunction(() => document.activeElement?.id === 'design-comparison')
  await visible('Complete runs at their final positions')
  if (revised) await visible('First choices under the selected brief')
  await fit()
  await page.goto(new URL(path!, base).href)
  await page.waitForFunction(() => document.activeElement?.id === 'design-replay')
  await visible('Evidence checks · 3/3')
  assert.ok(Math.abs(Number(await position.inputValue()) - e.moment.at) < 0.00011)
  if (!revised && ['01-04', '07-04', '08-04'].includes(r.id)) {
    // Exercise an end, an early and a middle event without touching the
    // lesson's independent player. The bounded replay stops automatically.
    await button('Replay the decision').press('Enter')
    await status('Short replay')
    await page
      .getByRole('status')
      .filter({ hasText: 'Short replay' })
      .waitFor({ state: 'hidden', timeout: 9000 })
    const stop = Math.max(0, Math.min(0.88, e.moment.at - 0.06)) + 0.12
    assert.ok(Math.abs(Number(await position.inputValue()) - stop) < 0.00011)
    await button('Show decision reading').press('Enter')
    assert.ok(Math.abs(Number(await position.inputValue()) - e.moment.at) < 0.00011)
  }
  await position.press('Home')
  await position.press('ArrowRight')
  const frame = Number(await position.inputValue())
  assert.ok(frame > 0 && frame < 0.01)
  const memo = page.getByRole('textbox', { name: 'What would you measure on the real machine?', exact: true })
  await type(memo, 'Inspect ' + phrase)
  await page.reload()
  await memo.waitFor()
  assert.equal(await memo.inputValue(), 'Inspect ' + phrase)
  await button('Show noted reading').press('Enter')
  assert.equal(Number(await position.inputValue()), frame)
  await fit()
  await checkAnswer(e, phrase)
  await button('Use these settings for a new trial').press('Enter')
  await page.waitForURL(new URL('/challenge/' + r.id, base).href)
  await checkAnswer(e, phrase)
  await page
    .locator('header')
    .getByText(revised ? c.twist : c.brief, { exact: true })
    .waitFor()
}
try {
  for (const id of ids) {
    try {
      const r = await loadRig(id)
      await page.goto(new URL('/challenge/' + id, base).href)
      await save.press('Enter')
      await status('Revise the design.')
      await attempt(r, false)
      await attempt(r, true)
      await button('Brief').press('Enter')
      assert.equal(await note.inputValue(), 'Check ' + id + ' original')
      await visible('The settings changed.')
      assert.equal(await numeric.inputValue(), '')
      await setup(r, r.challenge!.answer)
      await checkAnswer(evaluate(r, r.challenge!.answer), 'Check ' + id + ' original')
      console.log(
        id +
          ' · both briefs, failed and passing trials, numerical feedback, replay, comparison and recovery passed',
      )
    } catch (error) {
      const detail = id + ' ' + page.url() + ' ' + String(error).slice(0, 560)
      failures.push(detail)
      console.error(detail)
      if (failures.length >= 3) break
    }
  }
  assert.deepEqual(failures, [])
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
