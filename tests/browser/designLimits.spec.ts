import {expect,test} from '@playwright/test'
import {AxeBuilder} from '@axe-core/playwright'

test('the same loop can miss its temperature budget or use excess coolant',async({page:p,browserName})=>{
  await p.setViewportSize({width:320,height:768})
  await p.goto('/courses/fluids/14#problem-1')
  const loop=p.locator('#problem-1'),field=loop.getByRole('textbox'),result=loop.getByRole('status')
  await expect(field).toHaveAccessibleDescription(/exact value in L\/s/)
  const attempt=async(text:string,note:string)=>{
    await field.fill(text)
    await field.press('Enter')
    await expect(result).toContainText(note)
    await expect(loop.getByRole('alert')).toHaveCount(0)
  }
  await attempt('0.7995 L/s','cannot carry 16 kW')
  await expect(result).toContainText('Try again')
  await attempt('51 L/min','below 5 K')
  await attempt('799.999999999999999 mL/s','last digit')
  await attempt('48 L/min','Correct')
  await expect(result).toContainText('Your first attempt missed')
  await p.reload()
  await expect(field).toHaveValue('48 L/min')
  await expect(result).toContainText('Correct')
  await loop.locator('summary').filter({hasText:'Compare with your first answer'}).press('Enter')
  const first=loop.locator('.original-comparison')
  await expect(first).toContainText('0.7995 L/s')
  await expect(first).toContainText('cannot carry 16 kW')
  expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
  if(browserName==='chromium'){
    const scan=await new AxeBuilder({page:p}).include('#problem-1')
      .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
    expect(scan.violations.map(v=>v.id)).toEqual([])
  }
})
