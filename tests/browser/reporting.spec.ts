import {test,expect,type Page} from '@playwright/test'
import {AxeBuilder} from '@axe-core/playwright'

async function fits(p:Page){
  expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
}

test('show how units change after checking, retaining a distinct first reading',async({page:p,browserName})=>{
  await p.setViewportSize({width:360,height:800})
  await p.goto('/courses/solids/02#problem-1')
  const q=p.locator('#problem-1')
  const entry=q.getByRole('textbox')
  const note=q.locator('[role=status] .checked-conversion')
  await entry.fill('0.45 mm/m')
  await expect(note).toHaveCount(0)
  await entry.press('Enter')
  await expect(q.getByRole('status')).toContainText('Try again')
  await expect(note).toContainText('multiply by 1000')
  await expect(note).toContainText('450 με')
  await entry.fill('0.06%')
  await expect(note).toHaveCount(0)
  await entry.press('Enter')
  await expect(q.getByRole('status')).toContainText('Correct')
  await expect(note).toContainText('600 με')
  await p.reload()
  await expect(entry).toHaveValue('0.06%')
  await expect(note).toContainText('600 με')
  await q.locator('summary').filter({hasText:'Compare with your first answer'}).press('Enter')
  await expect(q.locator('.original-comparison .checked-conversion')).toContainText('450 με')
  await fits(p)
  if(browserName==='chromium'){
    const a=await new AxeBuilder({page:p}).include('#problem-1').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
    expect(a.violations.map(v=>[v.id,v.nodes[0]?.target,v.nodes[0]?.failureSummary])).toEqual([])
  }
})

test('a decay rate is independent of a turn count or cycle frequency',async({page:p})=>{
  await p.setViewportSize({width:320,height:740})
  await p.goto('/courses/controls/03#problem-3')
  const q=p.locator('#problem-3')
  const entry=q.getByRole('textbox')
  await entry.fill('-9 Hz')
  await entry.press('Enter')
  await expect(q.getByRole('alert')).toContainText('Hertz counts cycles')
  await expect(q.locator('.checked-conversion')).toHaveCount(0)
  await entry.fill('−540 1/min')
  await entry.press('Enter')
  await expect(q.getByRole('status')).toContainText('You solved this on the first try.')
  await expect(q.locator('.checked-conversion')).toContainText('divide by 60')
  await expect(q.locator('.checked-conversion')).toContainText('−9 s⁻¹')
  await fits(p)
  await p.goto('/courses/physics1/08#problem-2')
  const turn=p.locator('#problem-2')
  const rotation=turn.getByRole('textbox')
  await rotation.fill('3240 degrees')
  await rotation.press('Enter')
  await expect(turn.getByRole('status')).toContainText('9 rev')
  await expect(turn.getByRole('status')).toContainText('Correct')
  await rotation.fill('9 revolutions')
  await rotation.press('Enter')
  await expect(turn.getByRole('status')).toContainText('Correct')
  await expect(turn.locator('[role=status] .checked-conversion')).toHaveCount(0)
  await fits(p)
})

test('the log links to the new reasoning, including keyboard review of the support decision',async({page:p})=>{
  await p.setViewportSize({width:390,height:844})
  for(const [name,anchor,lines] of [
    ['What cancels between two sensors?','#idea-3','The two unknown derivative values'],
    ['Resolve a glancing impact','#idea-4','50 to 42 J']
  ]){
    await p.goto('/status')
    await p.locator('summary').filter({hasText:'Earlier updates'}).press('Enter')
    await p.getByRole('link',{name}).first().press('Enter')
    await expect(p).toHaveURL(new RegExp(anchor+'$'))
    const section=p.locator(anchor)
    await expect(section).toContainText(lines)
    await expect(section.locator('.katex').first()).toBeVisible()
    await expect(section.locator('.katex-error')).toHaveCount(0)
    await fits(p)
  }
  await p.goto('/status')
  await p.locator('summary').filter({hasText:'Earlier updates'}).press('Enter')
  await p.getByRole('link',{name:/Can the stop hold the arm/}).press('Enter')
  const q=p.locator('#problem-2')
  await q.getByRole('radio',{name:/arm loses contact/}).press('Space')
  await q.getByRole('button',{name:'Check answer'}).press('Enter')
  await expect(q.getByRole('status')).toContainText('Correct')
  await q.getByRole('button',{name:'Show solution'}).press('Enter')
  await expect(q).toContainText('R = −30 N')
  await fits(p)
})
