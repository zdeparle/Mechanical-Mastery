/** Exercise an isolated, local-only browser. MM_RIG_IDS accepts comma-separated lesson IDs. */
import assert from 'node:assert/strict'
import { loadRig, type Control, type Rig, type Values } from '../../src/rigs'
import { digits } from '../../src/rigs/format'
import { base, isolatedPage, launchLocal } from './local'

const ids =
  process.env.MM_RIG_IDS?.split(',') ??
  Array.from({ length: 48 }, (_, i) => String(Math.floor(i / 4) + 1).padStart(2, '0') + '-0' + ((i % 4) + 1))
const browser = await launchLocal()
const errors: string[] = [],
  failures: string[] = []
const page = await isolatedPage(browser, errors)
page.setDefaultTimeout(6500)
const button = (name: string) => page.getByRole('button', { name, exact: true })
const field = (c: Control) =>
  c.options
    ? page.locator('aside').getByRole('combobox', { name: c.label })
    : page.locator('aside').getByRole('textbox', { name: c.label + ' value', exact: true })
const summary = (name: string) => page.locator('summary').filter({ hasText: name }).first()
const verifyWidth = async () => {
  const [visible, total] = await page.evaluate(() => [innerWidth, document.documentElement.scrollWidth])
  assert.ok(total <= visible + 1, `Page width ${total} px exceeds ${visible} px`)
}
const verifyReadings = async (r: Rig, v: Values, t = 1) => {
  const expected = r.solve(v, t)
  assert.deepEqual(
    await page.locator('.instrument .ledger dt').allTextContents(),
    expected.metrics.map((m) => m.label),
  )
  assert.deepEqual(
    (await page.locator('.instrument .ledger dd:first-of-type').allTextContents()).map((s) => s.trim()),
    expected.metrics.map((m) => (digits(m.value, m.digits) + ' ' + m.unit).trim()),
  )
  assert.equal(await page.getByRole('alert').count(), 0)
}
const verifySettings = async (r: Rig, v: Values, t = 1) => {
  for (const c of r.controls) assert.equal(Number(await field(c).inputValue()), v[c.key], c.label)
  await verifyReadings(r, v, t)
}
const explainAndReturn = async (r: Rig, v: Values, t = 1) => {
  const route = page.url()
  await page.getByRole('link', { name: 'Explain this reading', exact: true }).click()
  const back = page.getByRole('link', { name: 'Return to this setup in the lab', exact: true })
  await back.waitFor()
  assert.equal(new URL(page.url()).searchParams.get('step'), 'explain')
  await verifyReadings(r, v, t)
  await verifyWidth()
  await back.click()
  await button('Reset experiment').waitFor()
  assert.equal(page.url(), route)
  await verifySettings(r, v, t)
}
const verifySaved = async (r: Rig, v: Values) => {
  const replay = page.getByRole('slider', { name: 'Run position', exact: true })
  await replay.press('Home')
  await replay.press('ArrowRight')
  const t = Number(await replay.inputValue())
  assert.ok(t > 0 && t < 1)
  const name = 'Replay trial ' + r.id
  await page.getByRole('textbox', { name: 'Run name', exact: true }).fill(name)
  await button('Save this run').click()
  await page.getByText('Saved ' + name, { exact: true }).waitFor()
  await page.goto(new URL('/lab', base).href)
  await page
    .getByRole('link', { name: new RegExp(name) })
    .first()
    .click()
  await page.getByText('Loaded ' + name, { exact: true }).waitFor()
  await verifySettings(r, v, t)
  await explainAndReturn(r, v, t)
}
const edit = async (r: Rig, v: Values) => {
  for (const c of r.controls) {
    const f = field(c),
      x = v[c.key]
    if (Number(await f.inputValue()) === x) continue
    if (c.options) await f.selectOption(String(x))
    else {
      await f.fill(String(x))
      await f.press('Enter')
    }
  }
  await verifySettings(r, v)
}
const verifyLab = async (r: Rig) => {
  await page.goto(new URL('/lab/' + r.id, base).href)
  await page.getByRole('heading', { level: 1, name: r.title, exact: true }).waitFor()
  await button('Reset experiment').click()
  await verifySettings(r, r.defaults)
  await button('Keep as baseline').click()
  const changed = { ...r.defaults }
  for (const c of r.controls) {
    const last = r.defaults[c.key] !== c.max
    const value = last ? c.max : c.min
    if (c.options) await field(c).selectOption(String(value))
    else
      await page
        .locator('aside')
        .getByRole('slider', { name: c.label, exact: true })
        .press(last ? 'End' : 'Home')
    changed[c.key] = value
  }
  await verifySettings(r, changed)
  assert.ok((await page.locator('.instrument .ledger small').count()) > 0)
  await button('Clear comparison').click()
  await summary('Load a preset').press('Enter')
  const p = r.presets.at(-1)!
  await page.locator('aside').getByRole('button', { name: p.name, exact: true }).click()
  await verifySettings(r, p.values)
  const all = summary('All sample values')
  await all.press('Enter')
  const table = all.locator('..').locator('tbody').first()
  await table.waitFor()
  assert.equal(await table.locator('tr').count(), r.solve(p.values).plots[0].series[0].points.length)
  await summary('When would this be wrong?').press('Enter')
  await page.getByText(r.counterexample, { exact: true }).first().waitFor()
  await summary('Engineering references').press('Enter')
  for (const s of r.sources) {
    const link = page.getByRole('link', { name: s.label, exact: true }).first()
    assert.equal(await link.getAttribute('href'), s.url)
  }
  await verifyWidth()
  await explainAndReturn(r, p.values)
  if (r.id.endsWith('-03')) await verifySaved(r, p.values)
}
const verifyChallenge = async (r: Rig) => {
  const c = r.challenge!
  await page.goto(new URL('/challenge/' + r.id, base).href)
  await page.getByRole('heading', { level: 1, name: c.title, exact: true }).waitFor()
  await button('Reset experiment').click()
  const save = button('Test & save design')
  await save.click()
  await page.getByRole('status').filter({ hasText: 'Revise the design.' }).waitFor()
  await edit(r, c.answer)
  await save.click()
  await page
    .getByRole('status')
    .filter({ hasText: c.check(c.answer).reason })
    .waitFor()
  await button('Changed requirement').click()
  await page.locator('header').getByText(c.twist, { exact: true }).waitFor()
  await edit(r, c.alternate)
  await save.click()
  await page
    .getByRole('status')
    .filter({ hasText: c.check(c.alternate, true).reason })
    .waitFor()
  await page.getByText(/Best designs meet 2\/2 briefs/).waitFor()
  await summary('Review criteria').press('Enter')
  await page.getByText(c.tradeoff, { exact: true }).waitFor()
  await verifyWidth()
  await page.reload()
  await page.locator('header').getByText(c.twist, { exact: true }).waitFor()
  await verifySettings(r, c.alternate)
  await explainAndReturn(r, c.alternate)
  await page.goto(new URL('/lab/' + r.id, base).href)
  await page.getByRole('heading', { level: 1, name: r.title, exact: true }).waitFor()
  await verifySettings(r, r.presets.at(-1)!.values)
}
try {
  for (const id of ids) {
    const r = await loadRig(id)
    const width = [320, 768, 1024, 390][Number(id.at(-1)) - 1]
    await page.setViewportSize({ width, height: 840 })
    try {
      await verifyLab(r)
      if (r.challenge) await verifyChallenge(r)
      console.log(
        id,
        r.controls.length +
          ' fields, preset and source notes passed' +
          (r.challenge ? ' with both design reviews' : ''),
      )
    } catch (error) {
      const message = id + ' ' + page.url() + ' ' + String(error).slice(0, 440)
      console.error(message)
      failures.push(message)
    }
  }
  assert.deepEqual(failures, [])
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
