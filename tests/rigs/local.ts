/** Temporary browser only. Explicitly block nonlocal requests, including from a service worker. */
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { chromium, firefox, webkit, type Browser } from 'playwright'

export const base = new URL(process.env.MM_TEST_URL ?? 'http://127.0.0.1:5274')
assert.ok(['localhost', '127.0.0.1'].includes(base.hostname))

export function launchLocal() {
  const channel = process.env.MM_BROWSER_CHANNEL || 'chrome'
  if (channel === 'webkit') return webkit.launch({ headless: true })
  if (channel === 'firefox') {
    const home = resolve('.cache/qa-tmp/browser-home')
    const env =
      process.platform === 'darwin'
        ? ({ ...process.env, HOME: home, CFFIXED_USER_HOME: home } as Record<string, string>)
        : undefined
    return firefox.launch({ headless: true, env })
  }
  return chromium.launch({ headless: true, channel: channel === 'chromium' ? undefined : channel })
}

export async function isolatedPage(browser: Browser, errors: string[]) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
  })
  context.setDefaultTimeout(9000)
  await context.route('**/*', (route) =>
    new URL(route.request().url()).origin === base.origin ? route.continue() : route.abort(),
  )
  const page = await context.newPage()
  page.on('pageerror', (e) => errors.push(e.message))
  return page
}
