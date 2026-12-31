import { test, expect, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'
import type { Film, Manuscript } from '../../media/types'
import { clipRoute, responseKey } from '../../src/views/companionState'

test.use({ serviceWorkers: 'block' })
const old: Film = JSON.parse(readFileSync('src/course/recordings/06-03-9b4e97c68dc7c1ef.json', 'utf8'))
const id = old.id, start = 3.757, end = 5.819, version = 'deadbeef01234567'
const route = clipRoute(old, start, end)
const laterPrompt = 'Which dimension sets the height of the upright rail?'

// Model a later publication entirely within this browser. A new title,
// first question and answer make accidental mixing of two editions visible.
async function revise(page: Page) {
  const later = {...old, version, asset:id + '-' + version + '.mp4', title:'A different rail test',
    decisions:old.decisions.map((d, i) => i === 0 ? {...d, prompt:laterPrompt} : d)}
  const writing: Manuscript = JSON.parse(readFileSync('public/films/06-03.read.json', 'utf8'))
  writing.title = later.title
  writing.version = 'fedcba9876543210'
  writing.chapters[0].decision!.prompt = laterPrompt
  await page.route('**/films/manifest.json', r => r.fulfill({json:{schema:1, films:[{id, version, asset:later.asset}]}}))
  await page.route('**/films/06-03.json', r => r.fulfill({json:later}))
  await page.route('**/films/06-03.read.json', r => r.fulfill({json:writing}))
}

test('A saved clip transcript and section bookmark retain the recorded question across a revision', async ({page}) => {
  await page.setViewportSize({width:320, height:780})
  await revise(page)
  const media: string[] = []
  page.on('request', req => { if (req.resourceType() === 'media') media.push(req.url()) })
  await page.goto(route + '#scene-1')
  const main = page.locator('main')
  const prior = main.getByRole('textbox', {name:old.decisions[0].prompt})
  await expect(main.getByRole('heading', {level:1})).toHaveText(old.title)
  await expect(main.getByRole('complementary', {name:'Earlier recording'})).toBeVisible()
  await prior.fill('The carriage dips at midspan.')
  await main.getByRole('button', {name:'Keep response'}).click()
  await main.getByRole('button', {name:'Bookmark this section'}).click()
  await expect(page.locator('html')).toHaveJSProperty('scrollWidth', 320)
  await main.getByRole('link', {name:'Read the current lesson'}).click()
  const current = main.getByRole('textbox', {name:laterPrompt})
  await expect(current).toHaveValue('')
  await current.fill('Use the 40 mm depth.')
  await main.getByRole('button', {name:'Keep response'}).click()
  await expect(main.getByRole('button', {name:'Bookmark this section'})).toBeVisible()
  await page.goto('/notebook')
  const bookmark = main.getByRole('link', {name:old.chapters[0].title, exact:true})
  await expect(bookmark).toHaveAttribute('href', route + '#scene-1')
  await bookmark.click()
  await expect(prior).toHaveValue('The carriage dips at midspan.')
  await main.getByRole('link', {name:'Read the current lesson'}).click()
  await expect(current).toHaveValue('Use the 40 mm depth.')
  expect(media).toEqual([])
})

test('An unsupported version cannot move the current reading with a stale film timestamp', async ({page}) => {
  await revise(page)
  await page.goto('/watch/06-03?mode=read&t=124.001&end=131.099&v=0000000000000000')
  const main = page.locator('main')
  await expect(main.getByRole('heading', {level:1})).toHaveText('A different rail test')
  await expect(main.getByRole('textbox', {name:laterPrompt})).toBeVisible()
  await expect(main.getByRole('complementary', {name:'Earlier recording'})).toHaveCount(0)
  await expect(main.locator('video')).toHaveCount(0)
})

test('A missing index never substitutes a different exercise and reload keeps the saved range', async ({page}) => {
  await revise(page)
  await page.route('**/films/manifest.json', r => r.abort(), {times:1})
  await page.goto(route + '#scene-1')
  const main = page.locator('main')
  await expect(main.getByRole('heading', {level:1})).toContainText('couldn’t open this recording')
  await expect(main.getByRole('textbox')).toHaveCount(0)
  await expect(main.locator('video')).toHaveCount(0)
  await main.getByRole('button', {name:'Reload clip'}).click()
  await expect(main.getByRole('textbox', {name:old.decisions[0].prompt})).toBeVisible()
  expect(new URL(page.url()).search).toBe(route.slice(route.indexOf('?')))
})

test('A recording outside the published lesson list cannot load from the archive', async ({page}) => {
  await page.route('**/films/manifest.json', r => r.fulfill({json:{schema:1,films:[]}}))
  await page.goto('/watch/04-02?t=4&end=9&v=8fe781560e7337eb')
  const main = page.locator('main')
  await expect(main.locator('#watch-heading')).toBeVisible()
  await expect(main.getByRole('complementary', {name:'Earlier recording'})).toHaveCount(0)
  await expect(main.locator('video')).toHaveCount(0)
})

// Use the same explicit opt-in as the current recording tests. The original
// file can be served from the local screening room without a video fixture.
if (process.env.MM_LIVE_FILMS === '1') {
  test('An old notebook clip plays the original frames and captions and preserves both stops', async ({page}) => {
    await page.setViewportSize({width:390, height:844})
    await revise(page)
    await page.goto('/notebook')
    const main = page.locator('main')
    await expect(main.getByRole('heading', {level:1})).toBeVisible()
    const records = {
      'clip:roof': {id:'roof', title:'Model roof', route, skill:id, version:old.version, start, end},
      [responseKey(id, old.version, 0)]: {answer:'My saved prediction', responded:false},
      [responseKey(id, version, 0)]: {answer:'A different question', responded:true},
    }
    await page.evaluate((entries) => new Promise<void>((ok, fail) => {
      const open = indexedDB.open('mechanical-mastery-v2', 2)
      open.onerror = () => fail(open.error)
      open.onsuccess = () => {
        const tx = open.result.transaction('entries', 'readwrite')
        for (const [key,value] of Object.entries(entries)) tx.objectStore('entries').put({
          path:'guest/' + key, record:{key, value, at:1, rev:'prior'}, pending:false,
        })
        tx.oncomplete = () => {open.result.close(); ok()}
        tx.onabort = () => fail(tx.error)
      }
    }), records)
    await page.reload()
    await main.getByRole('link', {name:'Model roof'}).click()
    const movie = main.locator('video')
    const clock = () => movie.evaluate((v: HTMLVideoElement) => v.currentTime)
    await expect(main.getByText('Saved clip · 0:03.757 – 0:05.819')).toBeVisible()
    await expect(movie.locator('source')).toHaveAttribute('src', new RegExp('/06-03-' + old.version + '\\.mp4$'))
    await expect(movie).not.toHaveAttribute('poster', /.+/)
    const track = '/recordings/06-03-' + old.version + '.vtt'
    await expect(movie.locator('track')).toHaveAttribute('src', track)
    await expect(main.getByRole('link', {name:'Download English captions'})).toHaveAttribute('href', track)
    await expect.poll(clock).toBeCloseTo(start, 2)
    await movie.evaluate((v: HTMLVideoElement) => {v.textTracks[0].mode = 'hidden'})
    await expect.poll(() => movie.evaluate((v: HTMLVideoElement) => v.textTracks[0].cues?.length)).toBe(old.cues.length)
    await movie.press('Space')
    const prompt = page.getByRole('dialog').getByRole('textbox', {name:old.decisions[0].prompt})
    await expect(prompt).toHaveValue('My saved prediction')
    await prompt.fill('I expect a dip in the middle.')
    await page.getByRole('button', {name:'Resume film'}).click()
    await expect(main.getByRole('button', {name:'Replay clip'})).toBeVisible()
    await expect.poll(clock).toBeCloseTo(end, 2)
    await expect(main.locator('.watch-captions')).toHaveText(old.cues[2].text)
    await main.getByRole('button', {name:'Skip to text'}).click()
    await main.getByRole('navigation', {name:'Written chapters'}).getByRole('button').first().click()
    await expect(main.getByRole('textbox')).toHaveValue('I expect a dip in the middle.')
    await main.getByRole('button', {name:'Return to clip'}).click()
    await expect.poll(clock).toBeCloseTo(start, 2)
    await main.getByRole('button', {name:'Play film'}).click()
    await expect(main.getByRole('button', {name:'Replay clip'})).toBeVisible()
    await expect.poll(clock).toBeCloseTo(end, 2)
    await expect(main.getByRole('link', {name:'Open the current film'})).toHaveAttribute('href', '/watch/' + id)
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  })

  test('Retrying an unavailable old movie keeps the original transcript and clip interval', async ({page}) => {
    await revise(page)
    await page.addInitScript(() => {
      document.addEventListener('loadstart', function first(event) {
        if (!(event.target instanceof HTMLVideoElement)) return
        document.removeEventListener('loadstart', first, true)
        const failed = URL.createObjectURL(new Blob(['incomplete'], {type:'video/mp4'}))
        event.target.addEventListener('error', () => URL.revokeObjectURL(failed), {once:true})
        event.target.src = failed
      }, true)
    })
    await page.goto(route)
    const main = page.locator('main')
    await expect(main.getByRole('alert')).toContainText('original transcript')
    await expect(main.getByRole('textbox', {name:old.decisions[0].prompt})).toBeVisible()
    await main.getByRole('button', {name:'Retry film'}).click()
    await expect.poll(() => main.locator('video').evaluate((v: HTMLVideoElement) => v.currentTime)).toBeCloseTo(start, 2)
    await expect(main.getByText('Saved clip · 0:03.757 – 0:05.819')).toBeVisible()
  })
}
