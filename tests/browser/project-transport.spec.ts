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

test('a borderline fit discloses which side of the printed error limit the tool reaches', async ({ page: p }) => {
  await p.setViewportSize({ width: 360, height: 800 })
  await p.goto('/projects/ghost')
  const enter = async (name: string, value: string) => {
    const box = p.getByRole('textbox', { name: name + ' value', exact: true })
    await box.fill(value)
    await box.press('Enter')
  }
  await enter('Fit natural frequency', '100.5')
  await enter('Fit damping ratio', '1.91')
  const fit = p.locator('p').filter({ hasText: 'Current fit error is' })
  await expect(fit).toContainText('just over 0.008 mm RMS')
  await enter('Fit damping ratio', '1.9101')
  await expect(fit).toContainText('just under 0.008 mm RMS')
  await p.reload()
  await expect(fit).toContainText('just under 0.008 mm RMS')
  expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1)
})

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

test('Playback speed changes screen time while the physical clock keeps its reading', async ({ page: p }) => {
  for (const [id, duration, physical] of [
    ['rover', 8, '1 s of lift'],
    ['ghost', 12, 'a 120 ms scan'],
    ['cooling', 12, '30 min of heating'],
  ] as const) {
    await p.goto('/projects/' + id)
    const player = replay(p)
    const speed = player.getByRole('group', { name: 'Replay speed' })
    await frame(p).fill('0.375')
    const reading = await frame(p).getAttribute('aria-valuetext')
    expect(reading).toBeTruthy()
    for (const [choice, factor] of [['2×', 0.5], ['½×', 2], ['¼×', 4], ['1×', 1]] as const) {
      await speed.getByRole('button', { name: choice, exact: true }).press('Enter')
      await expect(player).toContainText(`The full replay shows ${physical} in ${factor * duration} s.`)
      await expect(frame(p)).toHaveAttribute('aria-valuetext', reading!)
      await player.getByRole('button', { name: 'Reverse replay' }).press('Enter')
      await expect(player).toContainText(`The full replay shows ${physical} in ${factor * duration} s.`)
      await expect(frame(p)).toHaveValue('0.375')
    }
  }
})
