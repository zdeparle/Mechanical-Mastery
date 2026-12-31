/** Open the locally served projects with a temporary guest profile.
 * MM_TEST_URL selects a loopback origin. The helper blocks other requests. */
import assert from 'node:assert/strict'
import type { Page, Locator } from 'playwright'
import { base, isolatedPage, launchLocal } from '../rigs/local'
import { cases } from '../../src/projects/review'
import { views } from '../../src/projects/plates/traces'
import type { ProjectKey, Case } from '../../src/projects/types'

const browser = await launchLocal()
const failures: string[] = []
const ids: ProjectKey[] = ['rover', 'ghost', 'cooling']
const button = (scope: Page | Locator, name: string) => scope.getByRole('button', { name, exact: true })
const head = (page: Page, name: string) => page.getByRole('heading', { name, exact: true })
const enter = (element: Locator) => element.press('Enter')
const focused = async (element: Locator) => {
  await element
    .page()
    .waitForFunction((el) => !!el && el === document.activeElement, await element.elementHandle())
}
async function fits(page: Page) {
  const problem = await page.evaluate(() => {
    const root = document.documentElement
    if (root.scrollWidth > innerWidth + 1)
      return 'Document wider than ' + innerWidth + ' px (' + root.scrollWidth + ')'
    for (const n of document.querySelectorAll(
      '.project-spread button,.project-spread input,.project-spread select,.project-spread .project-plate svg',
    )) {
      const { width, left, right } = n.getBoundingClientRect()
      if (width && (left < -1 || right > innerWidth + 1))
        return n.outerHTML.slice(0, 96) + ' goes outside the viewport at ' + innerWidth + ' px'
    }
    for (const n of document.querySelectorAll<SVGSVGElement>(
      '.project-plate svg,.project-joint svg,.project-decay svg',
    )) {
      if (n.querySelector('[d*="Infinity"],[d*="NaN"]')) return 'Nonfinite SVG'
      for (const text of n.querySelectorAll('text')) {
        if (!text.getClientRects().length) continue
        const { left, right, top, bottom } = text.getBoundingClientRect()
        const box = n.getBoundingClientRect()
        if (left < box.left - 1 || right > box.right + 1 || top < box.top - 1 || bottom > box.bottom + 1)
          return 'Clipped label ' + text.textContent + ' in ' + n.getAttribute('aria-label')
      }
    }
    return null
  })
  assert.equal(problem, null)
}

async function inspect(page: Page, c: Case) {
  const replay = page.getByRole('region', { name: 'Design replay' })
  const position = replay.getByRole('slider', { name: 'Test replay position' })
  await position.waitFor()
  assert.equal(await button(page, 'Show worked comparisons').count(), 0)
  assert.equal(await replay.getByRole('slider').count(), 1)
  assert.equal(
    await page.locator('body').getByText(c.run(c.start).test.calculation, { exact: true }).count(),
    0,
  )
  const group = replay.getByRole('group', { name: 'View the model' })
  for (const label of views[c.id]) {
    const show = button(group, label)
    await enter(show)
    await focused(show)
    await position.press('Home')
    assert.equal(await position.inputValue(), '0')
    await position.press('End')
    assert.equal(await position.inputValue(), '1')
    assert.equal(await show.getAttribute('aria-pressed'), 'true')
    await fits(page)
  }
  await enter(button(group, views[c.id][0]))
  await enter(button(replay, '¼×'))
  await enter(button(replay, 'Reverse replay'))
  await enter(button(replay, 'Play'))
  await page.waitForFunction(
    () =>
      Number(document.querySelector<HTMLInputElement>('input[aria-label="Test replay position"]')?.value) < 1,
  )
  const expand = button(replay, 'Enlarge figure')
  await enter(expand)
  const dialog = page.getByRole('dialog')
  const zoom = button(dialog, 'Zoom in')
  await focused(zoom)
  const paused = await page.locator('input[aria-label="Test replay position"]').inputValue()
  await enter(zoom)
  await page.keyboard.press('Tab')
  await focused(dialog.getByRole('region', { name: 'Magnified figure' }))
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Escape')
  await focused(expand)
  assert.equal(await position.inputValue(), paused)
  assert.equal(await button(replay, 'Pause').count(), 0)
  await enter(button(replay, 'Reverse replay'))
  for (const [name, id] of [
    ['Constraints', 'project-spec'],
    [c.id === 'cooling' ? 'Full-speed inspection' : 'Test results', 'project-results'],
    ['Compare', 'project-comparison'],
    ['Defend your choice', 'project-statement'],
  ]) {
    await enter(button(replay, name))
    await focused(page.locator('#' + id))
  }
  if (c.id === 'ghost') {
    await enter(button(replay, 'Fit the release'))
    await focused(page.locator('#project-fit'))
    await enter(button(replay, 'Tune the drive'))
    await focused(page.locator('#project-drive'))
    const probe = page.getByRole('textbox', { name: 'Separate joint test load value', exact: true })
    for (const [load, state] of [
      ['8', 'closed'],
      ['16', 'just opening'],
      ['17', 'open'],
    ]) {
      await probe.fill(load)
      await enter(probe)
      await page.getByRole('img', { name: new RegExp('^The joint is ' + state + ' under') }).waitFor()
      await fits(page)
    }
  }
  if (c.id === 'cooling') {
    const fold = page.locator('summary').filter({ hasText: 'Reduced power-off test' })
    await enter(fold)
    const probe = page.getByRole('slider', { name: 'Time since shutdown' })
    await probe.waitFor()
    const tracked = await position.inputValue()
    await enter(button(page, 'One time constant'))
    assert.equal(await probe.getAttribute('aria-valuetext'), '60 s · 42.07 °C')
    await probe.press('End')
    assert.equal(await probe.inputValue(), '600')
    await fits(page)
    await probe.press('Home')
    assert.equal(await probe.inputValue(), '0')
    assert.equal(await position.inputValue(), tracked)
    await enter(fold)
  }
  await enter(button(page, 'Return to the controls'))
  await focused(page.locator('#project-replay'))
}

async function submit(page: Page, c: Case) {
  const form = page.locator('form').filter({ has: head(page, 'Defend your choice') })
  const numeric = form.locator('input[maxlength="100"]')
  const submitButton = button(form, c.revised ? 'Submit revised design' : 'Submit design')
  const valid = c.examples.find(({ values }) => {
    const q = c.run(values)
    return q.limits.every((l) => l.pass) && (q.objective?.pass ?? true)
  })!
  const { test } = c.run(valid.values)
  await enter(submitButton)
  assert.equal(new URL(page.url()).searchParams.has('run'), false)
  await form.getByRole('radio').nth(test.answer).check()
  await numeric.fill('9 kg')
  await enter(submitButton)
  const warning = form.getByRole('alert')
  await warning.waitFor()
  await focused(numeric)
  assert.equal(await numeric.getAttribute('aria-invalid'), 'true')
  assert.ok((await numeric.getAttribute('aria-describedby'))?.includes((await warning.getAttribute('id'))!))
  assert.equal(new URL(page.url()).searchParams.has('run'), false)
  await fits(page)
  await numeric.fill(test.target + ' ' + test.unit)
  assert.equal(await warning.count(), 0)
  assert.equal(await numeric.getAttribute('aria-invalid'), null)
  for (const control of c.controls) {
    const target = String(valid.values[control.key])
    if (control.options) {
      await page.getByRole('combobox', { name: new RegExp(control.label) }).selectOption(target)
    } else if (!control.key.startsWith('test')) {
      const field = page.getByRole('textbox', { name: control.label + ' value', exact: true })
      await field.fill(target)
      await enter(field)
    }
  }
  await form
    .locator('textarea')
    .fill('I compared the two trials and will check the modeled limit against the measured result.')
  await form.getByRole('checkbox').press('Space')
  await enter(submitButton)
  await head(page, c.revised ? '5 / 5 points' : '4 / 4 points').waitFor()
  await fits(page)
  const reveal = button(page, 'Show worked comparisons')
  await enter(reveal)
  await focused(head(page, 'What changes the decision?'))
  await enter(button(page, 'Inspect ' + valid.name.toLowerCase()))
  await focused(head(page, valid.name).last())
  await fits(page)
  await enter(button(page, 'Close worked comparisons'))
  await focused(reveal)
  assert.equal(await page.getByRole('region', { name: 'Worked replay' }).count(), 0)
  if (!c.revised) {
    await enter(button(page, 'Try the changed brief'))
    await head(page, 'Defend your choice').waitFor()
    await page.getByRole('link', { name: 'Read the original decision' }).waitFor()
  }
}

try {
  for (const width of [320, 390, 1440]) {
    const page = await isolatedPage(browser, failures)
    page.setDefaultTimeout(30000)
    await page.setViewportSize({ width, height: width === 320 ? 680 : width === 390 ? 844 : 960 })
    for (const id of ids) {
      await page.goto(new URL('/projects/' + id, base).href, { waitUntil: 'domcontentloaded' })
      await head(page, cases[id]().title).waitFor()
      await page.evaluate(() => document.fonts.ready.then(() => undefined))
      for (const revised of [false, true]) {
        const c = cases[id](revised)
        await inspect(page, c)
        await submit(page, c)
        console.log(
          width + ' · ' + id + ' · ' + (revised ? 'changed' : 'original') + ' inspected and submitted',
        )
      }
    }
    await page.context().close()
  }
  assert.deepEqual(failures, [])
} finally {
  await browser.close()
}
