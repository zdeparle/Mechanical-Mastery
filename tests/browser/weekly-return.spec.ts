import {test,expect,type Page} from '@playwright/test'
import {AxeBuilder} from '@axe-core/playwright'
import {readFile} from 'node:fs/promises'
import type {Entry} from '../../src/core/records'
import {weeks} from '../../src/degree/editions'
import {handInKey} from '../../src/degree/paper'
import {problemKey} from '../../src/degree/mark'
import {methods} from '../../src/degree/advising/transfer/catalog'
import {practicePath} from '../../src/degree/advising/transfer/record'
import {fieldsPaper} from '../course-record/recovery'
import {checked} from '../course-record/goal'

async function load(p:Page,entries:Entry[]){
  await p.goto('/settings')
  await p.getByLabel('Progress export').setInputFiles({name:'practice.json',mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({app:'mechanical-mastery',schema:2,entries}))})
  await p.getByRole('button',{name:'Merge work'}).press('Enter')
  await expect(p.locator('#data')).toContainText(entries.length+' record')
}
const fit=async(p:Page)=>expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)

test('a checked weekly set hands off to longer work and keeps the last independent answer after help',async({page:p})=>{
  await p.setViewportSize({width:320,height:730})
  const week=weeks.find(w=>w.course==='physics1'&&w.id==='02')!
  const {practice}=await week.read()
  await load(p,practice.slice(0,3).map((task,i)=>({at:Date.now()-5000+i,key:problemKey(week,i),value:checked(task,true),rev:'learner-'+i})))
  await p.goto('/courses/physics1/02#problem-4')
  const problem=p.locator('#problem-4')
  await expect(p.getByRole('link',{name:'Finish this week'})).toHaveCount(0)
  await problem.getByRole('textbox').first().fill('7')
  await problem.getByRole('button',{name:'Check answer'}).press('Enter')
  await problem.getByRole('button',{name:/solution/i}).first().press('Enter')
  await p.getByRole('link',{name:'Finish this week'}).press('Enter')
  await expect(p).toHaveURL('/courses/physics1?view=plan&week=2#finish-week')
  const finish=p.locator('#finish-week')
  await expect(finish).toContainText('Week 02')
  await expect(finish.getByRole('link',{name:'Derive the formula'})).toHaveAttribute('href','/courses/physics1/02#derive')
  await expect(finish.getByRole('link',{name:'Write the take-home assignment'})).toHaveAttribute('href','/courses/physics1/02#assignment')
  await expect(p.locator('.advice-action')).not.toContainText('Checking saved work')
  await expect(p.locator('#applications')).toHaveCount(0)
  await fit(p)
  await finish.getByRole('link',{name:'Write the take-home assignment'}).press('Enter')
  await expect(p).toHaveURL('/courses/physics1/02#assignment')
  await expect(p.locator('#assignment textarea').first()).toBeVisible()
})

test('review a launch constraint without borrowing the observer-frame question or exposing fresh work by URL',async({page:p,browserName})=>{
  await p.setViewportSize({width:320,height:720})
  const week=weeks.find(w=>w.course==='physics1'&&w.id==='02')!
  const task=(await week.read()).practice[3]
  const method=methods.find(m=>m.course==='physics1')!
  const first=practicePath(method,method.editions[0],'02')
  const second=practicePath(method,method.editions[1],'02')
  await p.goto(first)
  await expect(p.locator('.advice-action')).toContainText('Your destination')
  await expect(p.locator('.entry-prompt')).toHaveCount(0)
  await load(p,[{key:problemKey(week,3),at:Date.now()-5000,value:checked(task,false),rev:'check-launch'}])
  await p.goto('/courses/physics1?view=plan&week=2')
  const panel=p.locator('#applications')
  await expect(panel).toContainText('Review due')
  await expect(p.locator('.entry-prompt')).toHaveCount(0)
  await panel.getByRole('button',{name:'Try a new application'}).press('Enter')
  await expect(p).toHaveURL(first)
  await expect(p.locator('.entry-prompt')).toContainText('water jet')
  await expect(p.locator('main')).not.toContainText('The rise takes')
  await expect(p.locator('main')).not.toContainText('A lift rises')
  await expect(p.locator('main .engineering-plate')).toHaveCount(1)
  await fit(p)
  const answer=p.getByRole('textbox',{name:/Horizontal speed/})
  await answer.fill('6')
  await p.reload()
  await expect(answer).toHaveValue('6')
  await p.getByLabel('How sure are you?').selectOption('sure')
  await p.getByRole('button',{name:'Check answer'}).press('Enter')
  await expect(p.locator('#response')).toBeFocused()
  await expect(p.locator('#response')).toContainText('Incorrect')
  await expect(p.locator('main')).toContainText('Find the event before the range')
  await expect(p.locator('main')).toContainText('different application is scheduled')
  await p.getByRole('link',{name:'Return to your study plan'}).press('Enter')
  await expect(panel).toContainText('Next check')
  await panel.getByRole('button',{name:'Open early for practice'}).press('Enter')
  await expect(p).toHaveURL(second)
  await expect(p.locator('main')).toContainText('A lift rises')
  await p.getByRole('button',{name:'Get a hint'}).press('Enter')
  await p.getByRole('textbox',{name:/Speed relative/}).fill('7.8')
  await p.getByRole('button',{name:'Check answer'}).press('Enter')
  await expect(p.locator('#response')).toContainText('Correct with a hint')
  await p.reload()
  await expect(p.locator('#response')).toContainText('Correct with a hint')
  await expect(p.getByRole('button',{name:'Check answer'})).toHaveCount(0)
  await fit(p)
  await p.getByRole('link',{name:'Return to your study plan'}).press('Enter')
  await expect(panel).toContainText('First responses counted · 0')
  await panel.locator('summary').filter({hasText:'First responses'}).press('Enter')
  await expect(panel.getByRole('link',{name:'Application 1 · Incorrect'})).toHaveAttribute('href',first)
  await expect(panel.getByRole('link',{name:'Application 2 · Correct with a hint'})).toHaveAttribute('href',second)
  if(browserName==='chromium'){
    const audit=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()
    expect(audit.violations.map(v=>[v.id,v.nodes[0]?.target,v.nodes[0]?.failureSummary])).toEqual([])
  }
})

test('a copied straight-wire answer leaves the arc method available without disclosing the final or personal work',async({page:p})=>{
  await p.setViewportSize({width:390,height:790})
  const at=Date.now()-5000
  const exam=await fieldsPaper(at)
  const week=weeks.find(w=>w.course==='physics2'&&w.id==='08')!
  const copy={...checked((await week.read()).practice[0],true),reveal:true,first:'guided'}
  await load(p,[{key:handInKey(exam.id),value:exam,at,rev:'final-review'},
    {key:problemKey(week,0),value:copy,at:at+100,rev:'copied-wire'}])
  await p.goto('/courses/physics2?view=record')
  await p.getByRole('link',{name:/Apply the method/}).press('Enter')
  await expect(p.locator('#revisit')).toContainText('Final A · Question 1')
  await expect(p.locator('#applications')).toContainText('Magnetic fields of circular arcs')
  const download=p.waitForEvent('download')
  await p.getByRole('button',{name:'Download plan'}).press('Enter')
  const copyOfPlan=await readFile(await (await download).path(),'utf8')
  expect(copyOfPlan).toContain('Final A · Question 1')
  expect(copyOfPlan).not.toMatch(/arcexercise01|Private field calculation|\?paper=|quarter-annulus|semicircular/)
  await p.getByRole('button',{name:'Try a new application'}).press('Enter')
  await expect(p.locator('.entry-prompt')).toContainText('semicircular')
  await p.getByRole('textbox',{name:/Field along z/}).fill('12.566 μT')
  await p.getByRole('button',{name:'Check answer'}).press('Enter')
  await expect(p.locator('#response')).toContainText('Correct without a hint')
  await fit(p)
  await p.getByRole('link',{name:'Return to your study plan'}).press('Enter')
  await expect(p.locator('#applications')).toContainText('First responses counted · 1')
  await expect(p.locator('main')).not.toContainText('Final A · Question 1')
  await expect(p.locator('.advice-action')).not.toContainText('Review the example')
})
