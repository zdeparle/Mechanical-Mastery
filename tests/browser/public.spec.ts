import {test,expect} from '@playwright/test'
import {skills} from '../../src/course/catalog'
import {toolIds} from '../../src/tools/schema'

test.describe('Published workshop routes',()=>{
  test.use({javaScriptEnabled:false})
  test('the general handbook and all math reviews remain readable without script',async({browserName,request,page})=>{
    test.skip(browserName!=='chromium'||!!process.env.MM_TEST_URL,'Check the static files in one build.')
    test.setTimeout(80000)
    for(const {id} of skills){
      const res=await request.get('/math/'+id)
      expect(res.status()).toBe(200)
      const content=await res.text()
      expect(content).toContain('<h2>Worked example</h2>')
      expect(content).toContain('<summary>Hint</summary>')
      expect(content).toContain('<summary>Solution</summary>')
      expect(content).toContain('href="/lesson/'+id+'/text"')
      await res.dispose()
    }
    await page.setViewportSize({width:320,height:760})
    await page.goto('/tools')
    const index=page.locator('main')
    await expect(index.locator('a[href^="/tools/"]')).toHaveCount(toolIds.length)
    let setups=0
    for(const id of toolIds){
      const res=await page.goto('/tools/'+id)
      expect(res?.status()).toBe(200)
      const main=page.locator('main')
      if(id==='converter'){
        await expect(main.locator('section>details')).toHaveCount(44)
        await main.locator('summary').first().press('Enter')
        await main.locator('summary').nth(1).press('Enter')
        await expect(main.locator('details[open] details[open] p')).toBeVisible()
      }else{
        const blocks=main.locator('section')
        const count=await blocks.count()
        expect(count).toBeGreaterThan(0)
        setups+=count
        await expect(main.locator('math')).toHaveCount(count)
        await expect(main.locator('a[href^="https://"]').first()).toBeVisible()
        for(const block of await blocks.all()){
          await block.locator('summary').press('Enter')
          await expect(block.locator('details[open] dl')).toHaveCount(2)
          await expect(block.locator('details')).not.toContainText(/NaN|Infinity/)
        }
      }
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
      expect(overflow,id).toBeLessThanOrEqual(1)
    }
    expect(setups).toBe(23)
  })
  test('each lesson, its text route and scene reader ship distinct, useful public HTML',async({browserName,request,page})=>{
    test.skip(browserName!=='chromium'||!!process.env.MM_TEST_URL,'Read the locally built files once, without client routing.')
    test.setTimeout(75000)
    for(const {id} of skills){
      const path='/lesson/'+id
      const base='https://mechanical-mastery.vercel.app'
      for(const url of [path,path+'/text','/watch/'+id]){
        const res=await request.get(url)
        expect(res.status(),url).toBe(200)
        const html=await res.text()
        const canonical=url.endsWith('/text')?path:url
        expect(html,url).toContain('<link rel="canonical" href="'+base+canonical+'">')
        expect(html,url).toContain('<h1>')
        if(url.startsWith('/lesson')){
          expect(html,url).toContain('<p class="mono">'+id.replace('-','.')+' · ')
          expect(html,url).toContain('<math ')
          expect(html,url).toContain('<summary>Input values for each trial')
          expect(html,url).toContain('<summary>Compare with your prediction')
          expect(html,url).toContain('<summary>Show solution')
        }else{
          expect(html,url).toContain('<h2>')
          expect(html,url).toContain(path)
        }
        await res.dispose()
      }
    }
    await page.setViewportSize({width:360,height:800})
    await page.goto('/lesson/07-01/text')
    const text=page.locator('main article.reading')
    await expect(text.locator('math')).toHaveCount(1)
    for(const title of ['Input values for each trial','Extra practice','Show solution']){
      const summary=text.locator('summary').filter({hasText:title}).first()
      await summary.focus()
      await summary.press('Enter')
      await expect(summary.locator('..')).toHaveAttribute('open','')
    }
    await expect(text.getByText(/75%/).filter({hasText:'Run position'})).toBeVisible()
  })
})
