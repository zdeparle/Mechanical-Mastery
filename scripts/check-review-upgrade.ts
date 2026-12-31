/** Rehearse an update with one tab still using the old drawing tolerance.
 * Clients share an origin, a guest database and a real service worker. */
import {expect,type Page} from '@playwright/test'
import {rehearsal} from './study-rehearsal'
import edits from '../tests/termReview/edits.json' with {type:'json'}
const [then,now='dist']=process.argv.slice(2)
const path='/courses/term-1/design'
const oldPath=path+'?edition='+edits['01'].before
const nextPath=path+'?edition='+edits['01'].after
const angle=(p:Page)=>p.locator('#A1 input')
const answer=(p:Page)=>p.locator('#main-argument textarea')
const result=(p:Page)=>p.locator('#main-argument .case-result')
async function fill(p:Page,note:string){
  await angle(p).fill('19.999 mrad')
  await p.locator('#A2 input').fill('0.02452822 J')
  await p.locator('#A3 input').fill('56.9222 mJ')
  await p.locator('#A4 input[value="1"]').check()
  await answer(p).fill(note)
  await p.getByRole('button',{name:'Check part A',exact:true}).press('Enter')
}
await rehearsal(then,now,async({classroom,ready,deploy,snapshot})=>{
  const first=await classroom.newPage()
  await first.goto(path)
  const prior='The lighter sign clears the old conditions.'
  const current='Check the extreme pair of positions.'
  await fill(first,prior)
  await expect(result(first)).toContainText('4 of 4')
  await ready(first)
  await classroom.setOffline(true)
  await first.reload({waitUntil:'domcontentloaded'})
  await expect(answer(first)).toHaveValue(prior)
  deploy()
  await classroom.setOffline(false)
  const page=await classroom.newPage()
  await page.goto(path)
  await expect(page.getByText('Your earlier edition')).toBeVisible()
  await expect(result(page)).toContainText('4 of 4')
  await expect(page.locator('#main .engineering-plate')).toHaveCount(0)
  await page.getByRole('link',{name:'Open current edition'}).press('Enter')
  await expect(page).toHaveURL(nextPath)
  await expect(angle(page)).toHaveValue('')
  await expect(page.locator('#main .engineering-plate')).toBeVisible()
  await expect(page.locator('#transfer,#review-books')).toHaveCount(0)
  await fill(page,current)
  await expect(result(page)).toContainText('3 of 4')
  await angle(page).fill('0.02 rad')
  await page.getByRole('button',{name:'Recheck part A'}).press('Enter')
  await expect(result(page)).toContainText('4 of 4')
  const late='This edit came from a tab with the earlier problem.'
  await answer(first).fill(late)
  await ready(page)
  await page.getByRole('link',{name:'Open earlier copy 1'}).press('Enter')
  await expect(page).toHaveURL(oldPath)
  await expect(answer(page)).toHaveValue(late)
  await expect(angle(page)).toHaveValue('19.999 mrad')
  await classroom.setOffline(true)
  await page.reload({waitUntil:'domcontentloaded'})
  await expect(answer(page)).toHaveValue(late)
  await page.getByRole('link',{name:'Open current edition'}).press('Enter')
  await expect(answer(page)).toHaveValue(current)
  await expect(angle(page)).toHaveValue('0.02 rad')
  await expect(result(page)).toContainText('4 of 4')
  await page.locator('#main').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}))
  await snapshot(page,'review-sign')
  await classroom.setOffline(false)
  console.log('The earlier decision, late edit, exact contact envelope and correction survived the release and a second offline visit.')
})
