import {test,expect} from '@playwright/test'
import {skills} from '../../src/course/catalog'
test('release surfaces route, wrap and show the built-in reader',async({page:p,browserName})=>{
  test.setTimeout(105000)
  const widths=[360,390,768,1440]
  p.on('pageerror',error=>{throw error})
  let i=0
  for(const path of ['/', '/today','/learn','/reference','/reference/glossary','/projects','/projects/rover','/projects/ghost','/projects/cooling','/watch/06-03?mode=read','/challenge/10-04','/practice','/index','/about','/settings','/status','/lab','/progress','/notebook','/mistakes']){
    await p.setViewportSize({width:widths[i++%widths.length],height:880})
    await p.goto(path)
    await p.locator('.mast').waitFor()
    await p.locator('main h1').first().waitFor()
    await p.evaluate(()=>document.fonts.ready)
    expect(await p.locator('main h1').first().innerText(),path).not.toMatch(/isn’t in this edition|didn’t open|couldn’t load/)
    if(path==='/watch/06-03?mode=read')await expect(p.locator('#watch-heading')).toBeVisible()
    if(path==='/status')await expect(p.getByText('480 / 480')).toBeVisible()
    const delta=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
    expect.soft(delta,browserName+' '+path).toBeLessThanOrEqual(1)
  }
})
test('every control panel loads with readings and source notes',async({page:p,browserName})=>{
  test.skip(browserName!=='chromium','Sweep content once. Representative journeys run on each engine.')
  test.setTimeout(140000)
  await p.setViewportSize({width:360,height:812})
  p.on('pageerror',error=>{throw error})
  for(const {id} of skills){
    await p.goto('/lab/'+id)
    await p.locator('.instrument .ledger dd').first().waitFor()
    await expect(p.locator('main .katex')).toHaveCount(1)
    await expect(p.locator('main')).toContainText('Engineering references')
    await expect(p.locator('main')).not.toContainText('NaN')
    await p.evaluate(()=>document.fonts.ready)
    expect.soft(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),id).toBeLessThanOrEqual(1)
  }
})
