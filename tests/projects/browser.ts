/** Run with node --import tsx tests/projects/browser.ts against a local development or preview server. */
import assert from 'node:assert/strict'
import { base, isolatedPage, launchLocal } from '../rigs/local'
import { cases } from '../../src/projects/review'
import type { ProjectKey } from '../../src/projects/types'

const browser = await launchLocal()
const errors: string[] = []
const page = await isolatedPage(browser, errors)
const button = (name: string) => page.getByRole('button', { name, exact: true })
const heading = (name: string) => page.getByRole('heading', { name, exact: true })
const verifyWidth = async () => {
  const [screen, width] = await page.evaluate(() => [window.innerWidth, document.body.scrollWidth])
  assert.ok(width <= screen + 1, `${page.url()} body scroll width ${width} exceeds ${screen}`)
}
const auditAccessibility = async () => {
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
const casesToTry: ProjectKey[] = ['rover', 'ghost', 'cooling']
const saved: string[] = []
try {
  for (const id of casesToTry) {
    await page.goto(new URL('/projects/' + id, base).href)
    await heading(cases[id]().title).waitFor()
    for (const width of [320, 390, 768, 840, 1024, 390]) {
      await page.setViewportSize({ width, height: 880 })
      await verifyWidth()
    }
    assert.equal(await button('Show worked comparisons').count(), 0)
    await button('Keep as baseline').click()
    await button('Clear comparison').click()
    const play = button('Replay')
    await play.click()
    await button('Pause').click()
    for (const changed of [false, true]) {
      const c = cases[id](changed)
      const option = c.examples.find((o) => {
        const report = c.run(o.values)
        return report.limits.every((l) => l.pass) && (report.objective?.pass ?? true)
      })!
      for (const spec of c.controls) {
        const val = option.values[spec.key]
        if (spec.options) {
          await page
            .locator('aside')
            .getByRole('combobox', { name: new RegExp(spec.label) })
            .selectOption(String(val))
        } else {
          if (spec.key.startsWith('test')) continue
          const field = page.getByRole('textbox', { name: spec.label + ' value', exact: true })
          await field.fill(String(val))
          await field.press('Enter')
        }
      }
      const form = page.locator('form').filter({ has: heading('Defend your choice') })
      const report = c.run(option.values)
      const sensitivity = report.tables.at(-1)!
      const fold = page.locator('summary').filter({ hasText: sensitivity.title })
      await fold.click()
      const table = page.getByRole('region', { name: sensitivity.title })
      await table.waitFor()
      assert.equal(await table.locator('tbody tr').count(), 3)
      await page.getByText(/Ungraded sensitivity test/).waitFor()
      await verifyWidth()
      await auditAccessibility()
      await fold.click()
      const check = report.test
      await form.getByRole('radio').nth(check.answer).check()
      await form.locator('input[maxlength="100"]').fill(String(check.target) + ' ' + check.unit)
      await form
        .locator('textarea')
        .fill('Comparison saved for this exercise with an explicit self-assessment.')
      await form.getByRole('checkbox').check()
      await page.reload()
      await heading('Defend your choice').waitFor()
      assert.ok(await form.getByRole('checkbox').isChecked())
      await button(changed ? 'Submit revised design' : 'Submit design').click()
      await heading('The design meets the brief').waitFor()
      await heading(changed ? '5 / 5 points' : '4 / 4 points').waitFor()
      await verifyWidth()
      saved.push(page.url())
      await button('Show worked comparisons').click()
      await button('Inspect ' + option.name.toLowerCase()).click()
      await heading(option.name).last().waitFor()
      await verifyWidth()
      await auditAccessibility()
      if (!changed) {
        await button('Try the changed brief').click()
        await heading('Defend your choice').waitFor()
        assert.equal(await button('Show worked comparisons').count(), 0)
      }
    }
    console.log(id + ' · original and changed brief passed')
  }
  await page.setViewportSize({ width: 1270, height: 800 })
  await page.goto(new URL('/progress', base).href)
  await heading('Project shelf').waitFor()
  for (const run of saved) {
    assert.ok((await page.locator('a[href="' + run.slice(base.origin.length) + '"]').count()) > 0)
  }
  for (const run of saved) {
    await page.goto(run)
    await heading('The design meets the brief').waitFor()
    await verifyWidth()
  }
  await page.goto(new URL('/projects/rover?run=invalid', base).href)
  await heading('Review unavailable').waitFor()
  assert.deepEqual(errors, [])
  console.log('All six shelf links reopened. Invalid links protected the draft.')
} catch (error) {
  console.error(page.url(), errors, (await page.locator('body').innerText()).slice(-1300))
  throw error
} finally {
  await browser.close()
}
