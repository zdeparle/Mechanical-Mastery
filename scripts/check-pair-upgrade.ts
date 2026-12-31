/** Keep both judgments of the print stand's friction reserve on the
 * same device, including a later edit made in a tab from before release. */
import {expect,type Page} from '@playwright/test'
import {rehearsal} from './study-rehearsal'
import edits from '../tests/connections/edits.json' with {type:'json'}

const [then,now='dist']=process.argv.slice(2)
const path='/courses/statics/from-physics1'
const prior=path+'?edition='+edits['physics1-to-statics'].before
const probe='36.04 N',correct='0.036 kN'
const problem=(p:Page)=>p.locator('main #problem-1')
const field=(p:Page)=>problem(p).locator('input').first()
const grade=(p:Page)=>problem(p).getByRole('status').locator('strong')
const submit=async(p:Page,value:string,name='Check answer')=>{
  await field(p).fill(value)
  await problem(p).getByRole('button',{name,exact:true}).press('Enter')
}
await rehearsal(then,now,async({classroom,ready,deploy,snapshot})=>{
  const original=await classroom.newPage()
  await original.goto(path)
  await submit(original,probe)
  await expect(grade(original)).toHaveText('Correct')
  await ready(original)
  await classroom.setOffline(true)
  await original.reload({waitUntil:'domcontentloaded'})
  await expect(field(original)).toHaveValue(probe)
  await expect(grade(original)).toHaveText('Correct')
  deploy()
  await classroom.setOffline(false)
  const current=await classroom.newPage()
  await current.goto(path)
  await expect(current.locator('main a[href="'+prior+'"]')).toBeVisible()
  await expect(field(current)).toHaveValue('')
  await expect(current.locator('article.paired .pair-reading')).toHaveCount(0)
  await expect(problem(current).locator('figure.engineering-plate')).toBeVisible()
  await submit(current,probe)
  await expect(grade(current)).toHaveText('Try again')
  await expect(current.locator('article.paired .pair-reading')).toHaveCount(1)
  await problem(current).evaluate(node=>window.scrollTo(0,scrollY+node.getBoundingClientRect().top-24))
  await snapshot(current,'tow-reserve')
  await submit(current,correct,'Check again')
  await expect(grade(current)).toHaveText('Correct')
  const late='35.96 N'
  await field(original).fill(late)
  await ready(current)
  await current.locator('main a[href="'+prior+'"]').press('Enter')
  await expect(field(current)).toHaveValue(late)
  await expect(current.locator('#setup')).toContainText('Problem 1 · Unchecked edit')
  await classroom.setOffline(true)
  await current.reload({waitUntil:'domcontentloaded'})
  await expect(field(current)).toHaveValue(late)
  await submit(current,probe,'Check again')
  await expect(grade(current)).toHaveText('Correct')
  await current.goto(path)
  await expect(field(current)).toHaveValue(correct)
  await expect(grade(current)).toHaveText('Correct')
  await expect(current.locator('#setup')).toContainText('1 of 2 checked · 0 correct')
  console.log('Kept the earlier judgment, late edit and revised friction limit separate after reconnecting and working offline.')
})
