/** Test only newly created synthetic guest profiles. Export in memory and
 * merge into a second empty browser context through the normal data controls.
 */
import { strict as assert } from 'node:assert'
import type { Page } from 'playwright'
import { parseArchive, transferable } from '../../src/core/records'
import { cases, openSubmission, readDraft } from '../../src/projects/review'
import { replayRoute, physicalTime } from '../../src/projects/timeline'
import type { ProjectKey } from '../../src/projects/types'
import { base, isolatedPage, launchLocal } from '../rigs/local'

const browser = await launchLocal()
const errors: string[] = []
const source = await isolatedPage(browser, errors)
const peer = await source.context().newPage()
peer.on('pageerror', (error) => errors.push(error.message))
const dest = await isolatedPage(browser, errors)
const open = async (p: Page, path: string) => {
  await p.goto(new URL(path, base).href)
}
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
const form = (p: Page) =>
  p.locator('form').filter({ has: p.getByRole('heading', { name: 'Defend your choice', exact: true }) })
const explanation = (p: Page) => form(p).locator('textarea')
const value = (p: Page) => form(p).locator('input[maxlength="100"]')
const waitForAnswer = async (p: Page, text: string) => {
  await p.waitForFunction(
    (expected) =>
      Array.from(document.querySelectorAll('form textarea,form input[maxlength="100"]')).some(
        (e) => (e as HTMLInputElement).value === expected,
      ),
    text,
  )
}
const sizes = async (p: Page) => {
  for (const width of [320, 768, 882, 1440]) {
    await p.setViewportSize({ width, height: 860 })
    const documentWidth = await p.evaluate(() => document.documentElement.scrollWidth)
    assert.ok(documentWidth <= width + 1, p.url() + ' overflow at ' + width)
  }
}
const exportWork = async (page: Page) => {
  await open(page, '/settings')
  const pending = page.waitForEvent('download')
  await button(page, 'Export my work').click()
  const download = await pending
  const stream = await download.createReadStream()
  const result: Buffer[] = []
  for await (const chunk of stream) result.push(Buffer.from(chunk))
  return Buffer.concat(result)
}
const importWork = async (page: Page, buffer: Buffer) => {
  const picker = page.waitForEvent('filechooser')
  await button(page, 'Import a copy').click()
  await (await picker).setFiles({ name: 'synthetic-projects.json', mimeType: 'application/json', buffer })
  await button(page, 'Merge work').click()
  await page
    .locator('#data [role="status"]')
    .getByText(/records updated/)
    .or(page.locator('#data [role="status"]').filter({ hasText: /records updated/ }))
    .first()
    .waitFor()
}
const ids: ProjectKey[] = ['rover', 'ghost', 'cooling']
const saved = new Map<ProjectKey, string>()
try {
  await open(source, '/settings')
  await button(source, 'Dark').click()
  await button(source, 'Left').click()
  await button(source, 'Reduced').click()
  await source.getByRole('checkbox', { name: 'Use larger reading text' }).check()
  for (const id of ids) {
    const c = cases[id]()
    const draft = 'Working notes ' + id
    const note = 'Observation at the failed limit ' + id
    const answer = '1 ' + c.run(c.start).test.unit
    await open(source, '/projects/' + id)
    await open(peer, '/projects/' + id)
    await form(peer).waitFor()
    await form(source).getByRole('radio').first().check()
    await explanation(source).fill(draft)
    await waitForAnswer(peer, draft)
    await value(peer).fill(answer)
    await waitForAnswer(source, answer)
    assert.equal(await explanation(source).inputValue(), draft)
    assert.ok(await form(source).getByRole('radio').first().isChecked())
    await button(source, 'Submit design').click()
    await source.getByRole('heading', { name: 'The design needs another pass', exact: true }).waitFor()
    const path = new URL(source.url())
    const run = path.searchParams.get('run')!
    saved.set(id, run)
    await button(source, 'Inspect decisive frame').click()
    await source.getByRole('textbox', { name: 'Why did this trial fail?' }).fill(note)
    await open(dest, path.pathname + path.search)
    await dest.getByRole('heading', { name: 'Review unavailable' }).waitFor()
    await open(peer, path.pathname + path.search)
    assert.equal(await peer.getByRole('textbox', { name: 'Why did this trial fail?' }).inputValue(), note)
    await button(source, 'Edit a copy').click()
    await explanation(source).fill('Later draft ' + id)
    await button(source, 'Reset test controls').click()
    await source.reload()
    assert.equal(await explanation(source).inputValue(), 'Later draft ' + id)
    await sizes(source)
    console.log(id, 'two-tab updates arrived. The separate empty profile could not read the saved design.')
  }
  await peer.close()
  const buffer = await exportWork(source)
  const rows = parseArchive(buffer.toString('utf8'))
  assert.ok(rows.every(transferable))
  assert.equal(rows.filter((r) => r.key.startsWith('portfolio:')).length, 3)
  assert.equal(rows.filter((r) => r.key.startsWith('note:project-replay-')).length, 3)
  await open(dest, '/settings')
  await importWork(dest, buffer)
  await importWork(dest, buffer)
  await dest.locator('#data [role="status"]').filter({ hasText: '0 records updated.' }).waitFor()
  for (const id of ids) {
    const key = saved.get(id)
    const run = openSubmission(id, rows.find((r) => r.key === 'portfolio:' + key)!.value)!
    const restored = readDraft(id, rows.find((r) => r.key === 'project:' + id)!.value)!
    assert.equal(restored.defense, 'Later draft ' + id)
    assert.equal(run.draft.defense, 'Working notes ' + id)
    assert.deepEqual(restored.baseline?.values, run.draft.values)
    const r = cases[id]().run(run.draft.values)
    await open(dest, replayRoute(run))
    const player = dest.getByRole('slider', { name: 'Test replay position' })
    assert.equal(await player.getAttribute('aria-valuetext'), physicalTime(r, r.decision.at))
    const note = dest.getByRole('textbox', { name: 'Why did this trial fail?' })
    assert.equal(await note.inputValue(), 'Observation at the failed limit ' + id)
    const html = dest.locator('html')
    assert.equal(await html.getAttribute('data-hand'), 'left')
    assert.equal(await html.getAttribute('data-theme'), 'dark')
    assert.equal(await html.getAttribute('data-read'), 'true')
    await sizes(dest)
    await dest.getByRole('link', { name: 'Return to current draft' }).click()
    assert.equal(await explanation(dest).inputValue(), 'Later draft ' + id)
  }
  const roundTrip = parseArchive((await exportWork(dest)).toString('utf8'))
  for (const row of rows.filter((r) => /^(project|portfolio|note):/.test(r.key)))
    assert.deepEqual(
      roundTrip.find((e) => e.key === row.key),
      row,
    )
  assert.deepEqual(errors, [])
  console.log(
    browser.browserType().name(),
    'synthetic guest export, isolation, repeat import, submissions, drafts and pinned notes passed',
  )
} finally {
  await browser.close()
}
