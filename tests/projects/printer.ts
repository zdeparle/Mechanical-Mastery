/** Optional keyboard and live-region checks against the running local app.
 * No account, remote requests, screenshots or recorded traces. */
import assert from 'node:assert/strict'
import { base, isolatedPage, launchLocal } from '../rigs/local'

const browser = await launchLocal()
const errors: string[] = []
const page = await isolatedPage(browser, errors)
await page.routeWebSocket('**', () => {})
const replay = page.getByRole('region', { name: 'Design replay' })
const status = replay.getByRole('status')
const text = () => replay.locator('p.inkline').innerText()
const event = (name: string) => replay.getByRole('button', { name, exact: true }).press('Enter')
const field = async (name: string, number: number) => {
  const input = page.getByRole('textbox', { name: name + ' value', exact: true })
  await input.fill(String(number))
  await input.press('Enter')
  assert.equal(Number(await input.inputValue()), number)
}
const command = (profile: number) =>
  page.getByRole('combobox', { name: 'Drive command' }).selectOption(String(profile))
const disclosure = (label: string) => page.locator('summary').filter({ hasText: label }).press('Enter')
const width = async () => {
  for (const w of [320, 360, 768, 1440, 390]) {
    await page.setViewportSize({ width: w, height: 880 })
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    assert.ok(over <= 1, `Page overflows by ${over} px at ${w} px`)
  }
}
const submit = async (revised: boolean) => {
  const form = page.locator('form').filter({ hasText: 'Defend your choice' })
  await form
    .getByRole('radio')
    .nth(revised ? 0 : 1)
    .press('Space')
  await form.locator('input[maxlength="100"]').fill(revised ? '71.18 Hz' : '16000 N')
  await form
    .locator('textarea')
    .fill(
      revised
        ? 'A late cancellation leaves a high spot on the face despite the small final vibration.'
        : 'The split costs 4.97 ms but leaves less vibration than one step.',
    )
  await form.getByRole('checkbox').press('Space')
  await form.getByRole('button', { name: revised ? 'Submit revised design' : 'Submit design' }).press('Enter')
  await page.getByRole('heading', { name: revised ? '5 / 5 points' : '4 / 4 points' }).waitFor()
}

type Probe = HTMLElement & { announcements: string[] }
const listen = () =>
  status.evaluate((element) => {
    const node = element as Probe
    node.announcements = []
    new MutationObserver(() => {
      if (node.textContent?.trim()) node.announcements.push(node.textContent)
    }).observe(node, { childList: true, subtree: true, characterData: true })
  })
const messages = () => status.evaluate((el) => (el as Probe).announcements)

try {
  await page.goto(new URL('/projects/ghost', base).href)
  await page.getByRole('heading', { name: 'Fix the ghost print' }).waitFor()
  const mode = page.getByText('Undamped natural frequency', { exact: true })
  const crest = page.getByRole('combobox', { name: 'Compare crest 0 with' })
  const force = page.locator('summary').filter({ hasText: 'Separate force test' })
  assert.equal(await mode.count(), 0)
  assert.equal(await force.count(), 0)
  await crest.selectOption('12')
  await page.getByText(/beyond the 120 ms record/).waitFor()
  await crest.selectOption('8')
  await disclosure('Estimate damping from two crests')
  const guide = page.locator('details').filter({ hasText: 'Estimate damping from two crests' })
  await guide.locator('.katex').nth(3).waitFor()
  assert.equal(await guide.locator('.katex-error').count(), 0)
  await width()
  await field('Fit damping ratio', 2)
  await page.getByText(/Your crest arrives late/).waitFor()
  await field('Fit natural frequency', 100.7)
  await mode.first().waitFor()
  await force.press('Enter')
  await page.getByRole('region', { name: 'Separate force test on the selected head' }).waitFor()
  await page.getByRole('button', { name: 'Keep as baseline' }).press('Enter')
  await field('Fit damping ratio', 4)
  assert.equal(await mode.count(), 0)
  assert.equal(await force.count(), 0)
  await field('Fit damping ratio', 2)
  await command(2)
  await field('Spacing between steps', 4.97)
  await submit(false)
  await page.getByRole('button', { name: 'Try the changed brief' }).press('Enter')
  await field('Moving mass', 0.15)
  await field('Lateral stiffness', 63)
  await command(1)
  await field('Spacing between steps', 5.79)
  await page.getByRole('region', { name: 'Surface inspection' }).waitFor()
  await width()
  assert.equal(await status.textContent(), '')
  await listen()
  await event('Largest face error')
  assert.match(await text(), /0\.065177 mm above/)
  const announcements = await messages()
  assert.equal(announcements.length, 1)
  assert.match(announcements[0], /Largest face error.*9\.7292 ms.*0\.065177 mm above/)
  await page.waitForTimeout(200)
  assert.deepEqual(await messages(), announcements)
  const clock = replay.getByRole('slider')
  const from = await clock.inputValue()
  await event('Play')
  await page.waitForFunction((start) => {
    const slider = document.querySelector<HTMLInputElement>(
      '[aria-label="Design replay"] input[type="range"]',
    )
    return slider && Number(slider.value) > Number(start) + 0.03
  }, from)
  await event('Pause')
  assert.equal(await status.textContent(), '')
  assert.deepEqual(await messages(), announcements)
  await clock.press('ArrowRight')
  assert.deepEqual(await messages(), announcements)
  await event('Last sample on the face')
  assert.equal((await messages()).length, 2)
  await field('Lateral stiffness', 40)
  await command(2)
  await field('Spacing between steps', 10)
  assert.equal(await status.textContent(), '')
  await event('Largest face error')
  assert.match(await text(), /just before the return.*target falls/)
  await replay.getByText('Face error before return').waitFor()
  await replay.getByText('Error after target falls').waitFor()
  assert.equal((await messages()).length, 3)
  await field('Lateral stiffness', 63)
  await command(1)
  await field('Spacing between steps', 5.79)
  await event('Largest face error')
  await page.reload()
  await replay.waitFor()
  assert.equal(await status.textContent(), '')
  assert.match(await text(), /0\.065177 mm above/)
  await submit(true)
  assert.match(await text(), /0\.065177 mm above/)
  assert.equal(await status.textContent(), '')
  await width()
  if (process.env.MM_PROJECT_AXE === '1') {
    const { AxeBuilder } = await import('@axe-core/playwright')
    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    assert.deepEqual(
      audit.violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target) })),
      [],
    )
  }
  assert.deepEqual(errors, [])
  console.log(
    'Printer calibration, ridge, one-sided boundary, paused announcements, reload and scoring passed.',
  )
} finally {
  await browser.close()
}
