import {test,expect} from '@playwright/test'
import {skills} from '../../src/course/catalog'

test.describe('Published workshop routes',()=>{
  test.use({javaScriptEnabled:false})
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
