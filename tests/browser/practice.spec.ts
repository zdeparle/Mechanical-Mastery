import {expect,test,type Page} from '@playwright/test'
import {AxeBuilder} from '@axe-core/playwright'
import {getItem} from '../../src/bank'
import {selectPractice} from '../../src/core/practice'
import {evidenceFor} from '../../src/core/study'

const press=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).press('Enter')
const fit=async(p:Page)=>expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
test('practice respects one selected level and distinguishes opening a different set from resuming',async({page:p})=>{
  await p.setViewportSize({width:360,height:780})
  await p.goto('/practice')
  const proposal=p.getByRole('status',{name:'Planned practice'})
  await p.getByRole('combobox',{name:'Topic',exact:true}).selectOption('06-03')
  await press(p,'15 min')
  await press(p,'Stretch')
  await expect(proposal).toContainText('1 problem · about 2 min')
  await expect(proposal).toContainText('Include other levels')
  await fit(p)
  await press(p,'Start a set')
  const heading=p.locator('main h1')
  await expect(heading).toHaveText((await getItem('06-03','exit')).stem)
  const first=p.url()
  await p.getByText('Why these problems?',{exact:true}).press('Enter')
  await expect(p.locator('main')).toContainText('This problem · Stretch')
  await expect(p.locator('main')).toContainText('About 2 min for a first pass')
  await p.goBack()
  await expect(p.getByRole('link',{name:/Resume the saved set/})).toBeVisible()
  await p.getByLabel('Fill spare time with other levels').press('Space')
  await expect(proposal).toContainText('5 problems · about 7 min')
  await expect(proposal).toContainText('1 at stretch level, then 4 at other levels')
  await expect(p.getByRole('link',{name:/Resume the saved set/})).toHaveCount(0)
  await press(p,'Start a set')
  await expect(p.getByText('Question 1 / 5',{exact:true})).toBeVisible()
  expect(p.url()).not.toBe(first)
  await p.goBack()
  await p.getByLabel('Fill spare time with other levels').uncheck()
  await p.getByRole('link',{name:/Resume the saved set/}).press('Enter')
  await expect(p).toHaveURL(first)
  await expect(p.getByText('Question 1 / 1',{exact:true})).toBeVisible()
  await fit(p)
})

test('the advertised comparison is pinned to the sheet and persists across a reload',async({page:p,browserName})=>{
  await p.setViewportSize({width:390,height:850})
  await p.goto('/practice')
  const plan=selectPractice(evidenceFor([]),5)
  expect(plan.brief.question).toBeTruthy()
  await expect(p.getByRole('status',{name:'Planned practice'})).toContainText(plan.brief.question!)
  await press(p,'Start a set')
  const q=plan.requests[0]
  await expect(p.locator('main h1')).toHaveText((await getItem(q.skill,q.slot)).stem)
  await p.reload()
  await p.getByText('Why these problems?',{exact:true}).press('Enter')
  await expect(p.getByText(plan.brief.question!,{exact:true})).toBeVisible()
  await fit(p)
  if(browserName==='chromium'){
    const audit=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']).analyze()
    expect(audit.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
  }
})
