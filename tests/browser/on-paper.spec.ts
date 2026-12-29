import {test,expect,type Page} from '@playwright/test'
import {AxeBuilder} from '@axe-core/playwright'

const path='/courses/fluids/11#on-paper'
const title='Choosing a bore for an oil line'
async function read(page:Page){
  const paper=page.locator('#on-paper')
  await expect(paper.getByRole('heading',{level:3,name:title})).toBeVisible()
  await expect(paper).toContainText('15 kPa straight-run pressure budget')
  const answer=paper.locator('.paper-verify')
  await expect(answer).toBeHidden()
  await expect(paper.locator('.steps-reading')).toBeHidden()
  await paper.locator('summary').press('Enter')
  await expect(answer).toBeVisible()
  await expect(answer).toContainText('5.0625')
  await expect(paper.locator('.steps-reading')).toContainText('9.82 kPa')
  await expect(paper.locator('.katex-error')).toHaveCount(0)
  await expect(paper.locator('.equation math')).toHaveCount(2)
  // In script-free Firefox, promises from document.fonts.ready do not resolve in page.evaluate.
  await page.waitForLoadState('load')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
  await paper.locator('summary').press('Space')
  await expect(answer).toBeHidden()
}

test('from the phone syllabus to an ungraded oil-line calculation, using only the keyboard',async({page:p,browserName})=>{
  await p.setViewportSize({width:320,height:740})
  await p.goto('/courses/fluids')
  await p.locator('a[href="'+path+'"]').press('Enter')
  await expect(p).toHaveURL(path)
  await expect(p.locator('.reader #on-paper')).toBeVisible()
  await read(p)
  const nav=p.locator('nav[aria-label="In this week"]')
  if(!await nav.isVisible())await p.locator('aside summary').filter({hasText:'Contents'}).first().press('Enter')
  await nav.locator('a[href="#examples"]').press('Enter')
  await expect(p).toHaveURL('/courses/fluids/11#examples')
  if(!await nav.isVisible())await p.locator('aside summary').filter({hasText:'Contents'}).first().press('Enter')
  await nav.locator('a[href="#on-paper"]').press('Enter')
  await expect(p).toHaveURL(path)
  await expect(nav.locator('a[href="#on-paper"]')).toHaveAttribute('aria-current','location')
  await expect(nav.locator('[aria-current]')).toHaveCount(1)
  await p.locator('#on-paper summary').press('Enter')
  if(browserName==='chromium'){
    const results=await new AxeBuilder({page:p}).include('#on-paper').analyze()
    expect(results.violations.filter(v=>['serious','critical'].includes(v.impact??''))).toEqual([])
  }
})

test.describe('script-free study',()=>{
  test.use({javaScriptEnabled:false,viewport:{width:320,height:740}})
  test('the solution is still optional and usable in the static reading',async({page:p})=>{
    await p.goto(path)
    await expect(p.locator('.static-course #on-paper')).toBeVisible()
    await read(p)
  })
})
