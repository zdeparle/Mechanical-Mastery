import { expect, test, type Page } from '@playwright/test'
import { cases, fresh, submit, revision } from '../../src/projects/review'

const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
const form = (p: Page) => p.locator('form').filter({ hasText: 'Defend your choice' })
const rating = (p: Page) => form(p).getByRole('checkbox')

async function note(p: Page, expected: string, write?: string) {
  await button(p, 'Notes').click()
  const dialog = p.getByRole('dialog', { name: 'Field notes' })
  const input = dialog.getByRole('textbox')
  await expect(input).toHaveValue(expected)
  if (write) await input.fill(write)
  await dialog.getByRole('button', { name: 'Done' }).click()
}

test('two saved designs, their replay and the working draft keep separate notes and bookmarks', async ({
  page: p,
}) => {
  const project = '/projects/rover'
  const title = cases.rover().title
  await p.goto(project)
  const saved: [string, string, string][] = []
  const write = async (name: string, text: string) => {
    await expect(button(p, 'Bookmark this page')).toBeVisible()
    await button(p, 'Bookmark this page').click()
    await note(p, '', text)
    const url = new URL(p.url())
    saved.push([title + ' · ' + name, text, url.pathname + url.search])
  }
  await write('working draft', 'Try the lighter section.')
  await form(p).getByRole('radio').first().check()
  await form(p).locator('input[maxlength="100"]').fill('2250 W')
  await button(p, 'Submit design').click()
  await write('original · 1', 'Watch the stress at the last frame.')
  const replay = p.getByRole('region', { name: 'Design replay' }).getByRole('textbox')
  await replay.fill('The trolley is stationary.')
  await button(p, 'Edit a copy').click()
  await note(p, saved[0][1])
  await button(p, 'Submit design').click()
  await write('original · 2', 'Check that the support still bears the load.')
  await expect(replay).toHaveValue('')
  await p.reload()
  await note(p, saved[2][1])
  await p.goto('/notebook')
  for (const [name, text, route] of saved) {
    await expect(p.getByRole('link', { name, exact: true })).toHaveAttribute('href', route)
    const fold = p.locator('details').filter({ hasText: name }).filter({ hasNotText: 'Replay ·' })
    await fold.locator('summary').click()
    await expect(fold.getByRole('textbox')).toHaveValue(text)
    await expect(fold.getByRole('link')).toHaveAttribute('href', route)
  }
  await p.getByRole('link', { name: saved[1][0], exact: true }).click()
  await expect(replay).toHaveValue('The trolley is stationary.')
  await note(p, saved[1][1])
  await button(p, 'Remove bookmark').click()
  await p.goto(saved[2][2])
  await expect(button(p, 'Remove bookmark')).toBeVisible()
  await p.goto(project)
  await expect(button(p, 'Remove bookmark')).toBeVisible()
})

test('a legacy review note and draft bookmark still open on their own pages after import', async ({
  page: p,
}) => {
  const c = cases.rover()
  const run = submit('rover', { ...fresh(c), choice: 1, numeric: '2' }, 'prior', 1, false)
  const saved = { route: '/projects/rover', title: c.title }
  const route = run.route + '&at=decision#project-replay'
  const text = 'Review the motion at this point.'
  const entries = [
    { key: 'portfolio:prior', value: run },
    { key: 'note:project-rover', value: { id: 'project-rover', text, route, title: c.title } },
    { key: 'bookmark:project-rover', value: saved },
  ].map((e, i) => ({ ...e, at: 1234 + i, rev: 'old-' + i }))
  await p.goto('/settings')
  await p.getByLabel('Progress export').setInputFiles({
    name: 'existing-notes.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ app: 'mechanical-mastery', schema: 2, entries })),
  })
  await button(p, 'Merge work').click()
  await expect(p.locator('#data')).toContainText('3 records updated.')
  await p.goto(saved.route)
  await expect(button(p, 'Remove bookmark')).toBeVisible()
  await note(p, '', 'New draft.')
  await p.goto('/notebook')
  const fold = p.locator('details').filter({ hasText: c.title }).filter({ hasNotText: 'working draft' })
  await fold.locator('summary').click()
  await expect(fold.getByRole('link')).toHaveAttribute('href', route)
  await fold.getByRole('link').click()
  await note(p, text)
  await button(p, 'Bookmark this page').click()
  await p.goto(saved.route)
  await note(p, 'New draft.')
  await button(p, 'Remove bookmark').click()
  await p.goto(run.route)
  await expect(button(p, 'Remove bookmark')).toBeVisible()
  await note(p, text)
})

test('ungraded probes preserve a self-assessment, while design edits invalidate it', async ({ page: p }) => {
  for (const id of ['cooling', 'ghost'] as const) {
    await p.goto('/projects/' + id)
    await form(p).locator('textarea').fill('I checked the alternative under the same service conditions.')
    await rating(p).check()
    if (id === 'cooling') {
      await p.locator('summary').filter({ hasText: 'Try a different room or heat input' }).click()
      await p.getByRole('slider', { name: 'Separate heat test' }).press('ArrowUp')
      await p.getByRole('slider', { name: 'Separate room test' }).press('ArrowUp')
    } else {
      await p.getByRole('slider', { name: 'Separate joint test load' }).press('ArrowUp')
    }
    await expect(rating(p)).toBeChecked()
    await button(p, 'Reset test controls').click()
    await p.reload()
    await expect(rating(p)).toBeChecked()
    await p
      .getByRole('combobox', { name: id === 'cooling' ? 'Service action' : 'Drive command' })
      .selectOption('1')
    await expect(rating(p)).not.toBeChecked()
  }
})

test('a paused review and its exact comparison survive a missing link and a return through Today', async ({
  page: p,
}) => {
  const c = cases.rover()
  const first = submit(
    'rover',
    { ...fresh(c), choice: 0, numeric: '2', defense: 'First choice, same cut.' },
    'reviewA',
    1,
    false,
  )
  const second = submit(
    'rover',
    { ...first.draft, defense: 'Second choice with a different justification.' },
    'reviewB',
    2,
    true,
  )
  const change = submit(
    'rover',
    { ...revision(second), choice: 1, numeric: '1.875', defense: 'Change the lifting schedule.' },
    'reviewC',
    1,
    false,
  )
  const entries = [first, second, change].map((value, i) => ({
    key: 'portfolio:' + value.id,
    value,
    at: 1000 + i,
    rev: 'project-' + i,
  }))
  await p.goto('/settings')
  await p
    .getByLabel('Progress export')
    .setInputFiles({
      name: 'work.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify({ app: 'mechanical-mastery', schema: 2, entries })),
    })
  await button(p, 'Merge work').click()
  await expect(p.locator('#data')).toContainText('3 records updated.')
  await p.goto(change.route)
  await p.reload()
  const panel = p.getByRole('region', { name: 'Compare designs' })
  await expect(p.getByText(/The original used worked help/)).toBeVisible()
  await expect(p.getByText(/Changed brief \/ No worked help recorded/)).toBeVisible()
  await expect(panel.getByRole('link', { name: 'Attempt 2' })).toHaveAttribute('href', second.route)
  await panel.locator('summary').filter({ hasText: 'Compare the reasoning' }).press('Enter')
  await expect(panel).toContainText(second.draft.defense)
  await expect(panel).not.toContainText(first.draft.defense)
  await panel.getByRole('button', { name: 'Clear comparison' }).press('Enter')
  await p.reload()
  await expect(panel.getByText(/Baseline ·/)).toHaveCount(0)
  await p.goto(change.route + '&compare=first#project-comparison')
  await expect(panel.getByRole('link', { name: 'Attempt 1' })).toHaveAttribute('href', first.route)
  const resume = p.getByRole('link', { name: 'Resume project', exact: true })
  await p.goto('/today')
  await expect(resume).toHaveAttribute('href', change.route + '&compare=' + first.id + '#project-comparison')
  const replay = change.route + '&at=0.37#project-replay'
  await p.goto(replay)
  await expect(p.locator('#project-replay')).toBeVisible()
  await p.goto('/projects/ghost?run=unavailable')
  await expect(p.getByRole('heading', { name: 'Review unavailable' })).toBeVisible()
  await p.goto('/today')
  await expect(resume).toHaveAttribute('href', replay)
  await resume.click()
  await expect(p.locator('#project-replay')).toBeFocused()
})
