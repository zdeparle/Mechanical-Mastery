import { expect, test, type Page } from '@playwright/test'
import type { Entry } from '../../src/core/records'
import { cases, fresh, revision, submit, type Submission } from '../../src/projects/review'
import { draftKey } from '../../src/projects/schema'
import { replayRoute } from '../../src/projects/timeline'

const entry = (key: string, value: unknown, at: number): Entry => ({ key, value, at, rev: 'archive-' + at })
const row = (run: Submission, at: number) => entry('portfolio:' + run.id, run, at)
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
const review = (p: Page, run: Submission) => p.getByRole('article', { name: run.title, exact: true })
const heading = (p: Page, name: string) => p.getByRole('heading', { name, exact: true })
const editor = (p: Page) => p.locator('form').filter({ hasText: 'Defend your choice' })
const rover = cases.rover()

async function load(p: Page, entries: Entry[]) {
  await p.goto('/settings')
  await p.getByLabel('Progress export').setInputFiles({
    name: 'saved-projects.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ app: 'mechanical-mastery', schema: 2, entries })),
  })
}

async function merge(p: Page, entries: Entry[]) {
  await load(p, entries)
  await button(p, 'Merge work').click()
  await expect(p.locator('#data')).toContainText(
    entries.length === 1 ? '1 record updated.' : entries.length + ' records updated.',
  )
}

async function download(p: Page, label: string) {
  const wait = p.waitForEvent('download')
  await button(p, label).click()
  const file = await wait
  const chunks: Buffer[] = []
  for await (const chunk of await file.createReadStream()) chunks.push(Buffer.from(chunk))
  return Buffer.concat(chunks).toString('utf8')
}

test('Progress and the project desk agree on the grade, latest review and first comparison', async ({
  page: p,
}) => {
  const draft = { ...fresh(rover), choice: 0, numeric: '1.8 kW' }
  const first = submit('rover', draft, 'earlier_01', 1, false)
  const latest = submit('rover', { ...draft, values: { section: 3 } }, 'later-02', 2, true)
  const other = submit('rover', { ...draft, values: { section: 2 } }, 'heavy', 3, false)
  const old = { ...first, id: 'old', route: '/projects/rover?run=old', edition: 'studio-0' }
  const damaged = submit('rover', draft, 'damaged', 4, false)
  damaged.draft.values.section = 500
  const misleading = {
    ...latest,
    title: 'False title',
    summary: 'False summary',
    pass: false,
    total: 4,
    score: { ...latest.score, model: true, numerical: true, written: true, points: 4 },
  }
  await merge(p, [row(old, 11), row(first, 12), row(misleading, 14), row(other, 13), row(damaged, 15)])
  await p.setViewportSize({ width: 360, height: 780 })
  await p.goto('/progress')
  const main = p.locator('main')
  await expect(review(p, latest)).toContainText('Design · 1 / 1 · Lightest passing rail')
  await expect(review(p, latest)).toContainText('Review · 1 / 4 points')
  await expect(review(p, latest)).toContainText('Worked help used on this brief')
  await expect(review(p, other)).toContainText('Design · 0.5 / 1 · Within limits with extra mass')
  await expect(review(p, first)).toContainText('Design · 0 / 1')
  await expect(main).not.toContainText('False title')
  await expect(main).not.toContainText('False summary')
  await expect(main).toContainText('2 reviews unavailable')
  await expect(main.locator('a[href*="run=old"],a[href*="run=damaged"]')).toHaveCount(0)
  await expect(review(p, latest).getByRole('link', { name: 'Replay the decision' })).toHaveAttribute(
    'href',
    replayRoute(latest),
  )
  await expect(review(p, first).getByRole('link', { name: 'Compare with the first design' })).toHaveCount(0)
  expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)
  await review(p, latest).getByRole('link', { name: 'Compare with the first design' }).press('Enter')
  await expect(heading(p, '1 / 4 points')).toBeVisible()
  const panel = p.getByRole('region', { name: 'Compare designs' })
  await expect(panel.getByRole('link', { name: 'Attempt 1' })).toHaveAttribute('href', first.route)
  await p.locator('summary').filter({ hasText: 'Submitted reviews (3)' }).press('Enter')
  await expect(p.getByRole('button', { name: 'Use as baseline' })).toHaveCount(2)
  await expect(main).not.toContainText('False title')
  await p.goto('/projects')
  await expect(p.getByRole('link', { name: /Last review/ })).toHaveAttribute('href', latest.route)
  for (const run of [old, damaged]) {
    await p.goto(run.route)
    await expect(heading(p, 'Review unavailable')).toBeVisible()
    await expect(main.getByRole('link', { name: 'Check saved data or import a copy' })).toHaveAttribute(
      'href',
      '/settings#data',
    )
    await expect(main).not.toContainText('/ 4 points')
  }
  await p.goto('/projects/rover')
  await editor(p).getByRole('radio').first().check()
  await editor(p).locator('input[maxlength="100"]').fill('2.25')
  await button(p, 'Submit design').click()
  await expect(main).toContainText('Attempt 4')
})

test('a revision replays alone, then checks the exact original when it arrives', async ({ page: p }) => {
  const a = submit('rover', { ...fresh(rover), choice: 2, numeric: '2.25 kW' }, 'prior', 1, true)
  const b = submit('rover', { ...revision(a), choice: 1, numeric: '1.875 kW' }, 'updated', 1, false)
  await merge(p, [row(b, 22)])
  await load(p, [row(b, 22)])
  await button(p, 'Merge work').click()
  await expect(p.locator('#data')).toContainText('No records changed.')
  await p.goto('/progress')
  await expect(review(p, b)).toContainText('Review · ' + b.total + ' / 5 points')
  await expect(review(p, b).getByRole('link', { name: 'How to compare a second design' })).toHaveAttribute(
    'href',
    b.route + '&compare=first#project-comparison',
  )
  await review(p, b).getByRole('link').first().click()
  const main = p.locator('main')
  await expect(main).toContainText('Original review (saved copy)')
  await expect(main.locator('a[href*="run=prior"],a[href*="compare=prior"]')).toHaveCount(0)
  await expect(main).toContainText('The matching review is unavailable.')
  await merge(p, [row(a, 11)])
  await p.goto(b.route)
  await expect(p.getByRole('link', { name: 'Original review', exact: true })).toHaveAttribute('href', a.route)
  await expect(main).not.toContainText('The matching review is unavailable.')
  await merge(p, [row({ ...a, draft: { ...a.draft, values: { section: 3 } } }, 33)])
  await p.goto(b.route)
  await expect(heading(p, 'Review unavailable')).toBeVisible()
  await expect(main).toContainText('The original decision and the copy in the revision disagree.')
})

test('an incompatible draft stays exportable while the current draft survives a later repair or removal', async ({
  page: p,
}) => {
  const original = draftKey('rover')
  const old = entry(original, { ...fresh(rover), edition: 'studio-0', defense: 'Earlier copy' }, 1)
  const text = 'Measure trolley sag with the prop clear.'
  await merge(p, [old])
  await p.goto('/projects/rover')
  await expect(p.locator('main')).toContainText('Your edits use a separate draft.')
  await editor(p).locator('textarea').fill(text)
  await p.reload()
  await expect(editor(p).locator('textarea')).toHaveValue(text)
  await p.goto('/settings')
  const { entries } = JSON.parse(await download(p, 'Export my work')) as { entries: Entry[] }
  expect(entries.find((e) => e.key === original)).toEqual(old)
  expect(entries.find((e) => e.key === draftKey('rover', true))?.value).toMatchObject({ defense: text })
  for (const replacement of [entry(original, fresh(rover), 2), entry(original, null, 3)]) {
    await merge(p, [replacement])
    await p.goto('/projects')
    await p.getByRole('link', { name: 'Resume design', exact: true }).click()
    await expect(editor(p).locator('textarea')).toHaveValue(text)
  }
})

test('a substituted local route cannot redirect a review or partially replace an existing draft', async ({
  page: p,
}) => {
  const original = { ...fresh(rover), defense: 'Keep my decision.' }
  const run = submit('rover', { ...original, choice: 0, numeric: '2250 W' }, 'original', 1, false)
  const key = draftKey('rover')
  await merge(p, [entry(key, original, 1)])
  await load(p, [entry(key, fresh(rover), 2), row({ ...run, route: '/lesson/04-04' }, 3)])
  await expect(p.locator('#data [role="alert"]')).toContainText('The copy on this device has not changed.')
  await expect(button(p, 'Merge work')).toHaveCount(0)
  await p.goto('/projects/rover')
  await expect(editor(p).locator('textarea')).toHaveValue(original.defense)
  await p.goto(run.route)
  await expect(heading(p, 'Review unavailable')).toBeVisible()
})

test('an empty shelf skips project models and damaged local entries remain recoverable after a fresh edit', async ({
  page: p,
}) => {
  const requested: string[] = []
  p.on('request', (request) => {
    const path = new URL(request.url()).pathname
    if (/^\/src\/projects\/(review|ghost|rover|cooling|portfolio|Shelf)\.tsx?$|^\/assets\/Shelf-/.test(path))
      requested.push(path)
  })
  await p.goto('/progress')
  await expect(heading(p, 'Project shelf')).toBeVisible()
  expect(requested).toEqual([])
  const badDraft = entry('project:rover', { ...fresh(rover), choice: 15, defense: 'Recover this draft.' }, 12)
  const run = submit('rover', { ...fresh(rover), choice: 1, numeric: '1' }, 'held', 1, false)
  const badLink = row({ ...run, route: '/settings' }, 13)
  await p.evaluate(
    (records) =>
      new Promise<void>((resolve, reject) => {
        const open = indexedDB.open('mechanical-mastery-v2', 2)
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
          const db = open.result
          const tx = db.transaction('entries', 'readwrite')
          for (const record of records)
            tx.objectStore('entries').put({ path: 'guest/' + record.key, pending: false, record })
          tx.oncomplete = () => {
            db.close()
            resolve()
          }
          tx.onabort = () => reject(tx.error)
        }
      }),
    [badDraft, badLink],
  )
  await p.goto('/progress')
  await expect(p.getByRole('link', { name: 'Review saved data' })).toHaveAttribute('href', '/settings#data')
  await expect(review(p, run)).toHaveCount(0)
  await p.goto('/projects/rover')
  await editor(p).locator('textarea').fill('New draft on this device.')
  await p.reload()
  await expect(editor(p).locator('textarea')).toHaveValue('New draft on this device.')
  await p.goto('/settings')
  const backup = await download(p, 'Download recovery file')
  expect(backup).toContain('Recover this draft.')
  expect(backup).toContain('portfolio:held')
  const active = await download(p, 'Export my work')
  expect(active).toContain('New draft on this device.')
  expect(active).not.toContain('Recover this draft.')
  expect(active).not.toContain('portfolio:held')
})
