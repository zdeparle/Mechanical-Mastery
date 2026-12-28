/** Run with node --import tsx tests/rigs/handoff.ts against a local development or preview server. */
import assert from 'node:assert/strict'
import { base, isolatedPage, launchLocal } from './local'

const browser = await launchLocal()
try {
  for (const x of [0, 1]) {
    const errors: string[] = []
    const page = await isolatedPage(browser, errors)
    const button = (name: string) => page.getByRole('button', { name, exact: true }).first()
    const field = page.getByRole('textbox', { name: 'Final camera position value', exact: true })
    const verify = async () => {
      // The lab mounts before its saved-run effect replaces the default 0.5 m.
      await page.waitForFunction((target) => {
        const field = document.querySelector<HTMLInputElement>('[aria-label="Final camera position value"]')
        return field && field.value !== '' && Number(field.value) === target
      }, x)
      assert.equal(Number(await field.inputValue()), x)
      await page
        .getByText(/At the support the ideal point load/)
        .first()
        .waitFor()
      assert.deepEqual(errors, [])
    }
    await page.goto(new URL('/lesson/06-03', base).href)
    await page.getByLabel('At the center', { exact: true }).check()
    await button('Test prediction').click()
    await button('Adjust the rail').click()
    // The lesson moves focus back to its heading on the next frame after
    // changing stage. Wait for the handoff before sending a keyboard event.
    await page.waitForFunction(() => document.activeElement?.matches('article.night-shoot'))
    const slider = page.getByRole('slider', { name: 'Camera position', exact: true }).first()
    await slider.press(x ? 'End' : 'Home')
    assert.equal(await slider.inputValue(), String(x))
    assert.equal(await slider.getAttribute('aria-valuetext'), String(1000 * x) + ' mm from A')
    await button('Save this setup').click()
    await button('Saved to Workshop').waitFor()
    await page.getByRole('link', { name: 'Open full workshop' }).click()
    await verify()
    await page.goto(new URL('/lab', base).href)
    await page
      .getByRole('link', { name: /Night shoot/ })
      .first()
      .click()
    await verify()
    console.log(browser.browserType().name(), x, 'm direct and saved-run handoff passed')
    await page.context().close()
  }
} finally {
  await browser.close()
}
