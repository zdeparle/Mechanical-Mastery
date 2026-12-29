import {test, expect, type Page} from '@playwright/test'

// Hold the application module while the real prerendered document receives focus.
async function startAtSheet(page:Page){
  let resume!:()=>void
  const wait=new Promise<void>(resolve=>{resume=resolve})
  await page.route(/\/assets\/index-[\w-]+\.js$/,async route=>{await wait;await route.continue()})
  try{
    await page.goto('/courses/calc2',{waitUntil:'commit'})
    const sheet=page.locator('main:not(#content) a[href="/courses/calc2/review"]')
    await sheet.focus()
    await expect(sheet).toBeFocused()
  }finally{resume()}
}
async function holdCourse(page:Page){
  let resume!:()=>void
  const wait=new Promise<void>(resolve=>{resume=resolve})
  await page.route(/\/assets\/Courses-[\w-]+\.js$/,async route=>{await wait;await route.continue()})
  return resume
}
test('a focused course link stays ready for Enter when the reader loads',async({page})=>{
  await page.setViewportSize({width:390,height:844})
  await startAtSheet(page)
  const link=page.locator('main#content a[href="/courses/calc2/review"]')
  await expect(link).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/courses\/calc2\/review$/)
  await expect(page.locator('.review-question')).toHaveCount(14)
})

test('Enter still follows the focused link while the course module is arriving',async({page})=>{
  const resume=await holdCourse(page)
  try{
    await startAtSheet(page)
    await page.locator('main#content').waitFor({state:'attached'})
    await expect(page.locator('main#content a[href="/courses/calc2/review"]')).toHaveCount(0)
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/courses\/calc2\/review$/)
  }finally{resume()}
  await expect(page.locator('.review-question')).toHaveCount(14)
})

test('leaving the link for the header cancels focus recovery',async({page})=>{
  const resume=await holdCourse(page)
  const skip=page.locator('a[href="#content"]').first()
  try{
    await startAtSheet(page)
    await skip.focus()
    await expect(skip).toBeFocused()
  }finally{resume()}
  await expect(page.locator('main#content a[href="/courses/calc2/review"]')).toBeVisible()
  await expect(skip).toBeFocused()
  await expect(page).toHaveURL(/\/courses\/calc2$/)
})
