import { test, expect, type Page } from '@playwright/test'

const replay = (p: Page) => p.getByRole('region', { name: 'Design replay' })
const frame = (p: Page) => replay(p).getByRole('slider', { name: 'Test replay position' })
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
const start = async (p: Page) => {
  await frame(p).fill('0.2')
  await replay(p).getByRole('button', { name: 'Play', exact: true }).click()
  await expect.poll(async () => Number(await frame(p).inputValue())).toBeGreaterThan(0.22)
}

for (const id of ['rover', 'ghost', 'cooling']) {
  test(
    id + ' · leaving a moving draft saves its current frame and keeps the signed comparison',
    async ({ page: p }) => {
      await p.goto('/projects/' + id)
      const form = p.locator('form')
      await form.locator('textarea').fill('The lower setting leaves less margin.')
      const signoff = form.getByRole('checkbox')
      await signoff.check()
      await start(p)
      const at = Number(await frame(p).inputValue())
      await p.getByRole('link', { name: 'All projects', exact: true }).click()
      await expect(p).toHaveURL(/\/projects$/)
      await p.goBack()
      await expect(frame(p)).toBeVisible()
      const restored = Number(await frame(p).inputValue())
      expect(restored).toBeGreaterThanOrEqual(at)
      expect(restored).toBeLessThan(1)
      await expect(replay(p).getByRole('button', { name: 'Play', exact: true })).toBeVisible()
      await expect(signoff).toBeChecked()
      await expect(form.locator('textarea')).toHaveValue('The lower setting leaves less margin.')
      await start(p)
      await button(p, 'Reset test controls').click()
      await expect(frame(p)).toHaveValue('1')
      await p.reload()
      await expect(frame(p)).toHaveValue('1')
      await expect(signoff).toBeChecked()
    },
  )
}

test('returning from the changed brief starts a clean, paused replay', async ({ page: p }) => {
  await p.goto('/projects/ghost')
  const form = p.locator('form')
  await form.getByRole('radio').first().check()
  await form.locator('input[maxlength="100"]').fill('16 kN')
  await button(p, 'Submit design').click()
  await button(p, 'Try the changed brief').click()
  await start(p)
  await button(p, 'Replace draft with original brief').click()
  await expect(frame(p)).toHaveValue('1')
  await expect(replay(p).getByRole('button', { name: 'Replay', exact: true })).toBeVisible()
  await p.reload()
  await expect(frame(p)).toHaveValue('1')
  await expect(button(p, 'Submit design')).toBeVisible()
})
