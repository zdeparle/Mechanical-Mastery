import {test,expect} from '@playwright/test'
import {AxeBuilder} from '@axe-core/playwright'
import {readFile} from 'node:fs/promises'

test('a restored guided example keeps each earlier choice separate from the clarified version',async({page:p,browserName})=>{
  const time=Date.now()-1000000,base='coursework:capstone1:10:example-0c00cddd9413-'
  const saved={app:'mechanical-mastery',schema:2,exported:time+40,entries:[
    {key:base+'start-response',at:time,rev:'first',value:{choice:0}},
    {key:base+'pause-draft',at:time+25,rev:'saved',value:1}
  ]}
  await p.setViewportSize({width:320,height:750})
  const url='/courses/capstone1/10#guide-3'
  await p.goto(url)
  const block=p.locator('#guide-3')
  const prior=block.getByText('Your earlier guided example',{exact:true})
  await expect(block.locator('.guided-example')).toBeVisible()
  await expect(prior).toHaveCount(0)
  await p.goto('/settings')
  await p.locator('input[type=file]').setInputFiles({name:'study.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(saved))})
  await p.getByRole('button',{name:'Merge work'}).click()
  await p.goto(url)
  await prior.press('Enter')
  const example=block.locator('details').filter({hasText:'Original problem'}).last()
  await expect(example).toContainText('Each pass raises one patch by 1.3 K')
  await expect(example).toContainText('Your choice · The second.')
  await expect(example).toContainText('Draft · Exactly 2 K in the limit.')
  await expect(example.getByRole('radio')).toHaveCount(0)
  await expect(block).toContainText('Start the patch in equilibrium')
  const newGuide=block.locator('.guided-example')
  await expect(newGuide.getByRole('radio')).toHaveCount(3)
  await expect(newGuide.locator('input:checked')).toHaveCount(0)
  await expect(newGuide.locator('.example-response')).toHaveCount(0)
  expect(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true)
  if(browserName==='chromium'){
    const scan=await new AxeBuilder({page:p}).include('#guide-3')
      .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
    expect(scan.violations.map(v=>v.id)).toEqual([])
  }
  await newGuide.getByRole('radio').first().check()
  await newGuide.getByRole('button',{name:'Check my reasoning'}).click()
  await expect(newGuide.locator('.example-response')).toHaveCount(1)
  await p.reload()
  await expect(newGuide.locator('.example-response')).toHaveCount(1)
  await prior.press('Enter')
  await expect(example).toContainText('Draft · Exactly 2 K in the limit.')
  await p.goto('/settings')
  const ready=p.waitForEvent('download')
  await p.getByRole('button',{name:'Export my work'}).click()
  const entries=JSON.parse(await readFile(await (await ready).path(),'utf8')).entries
  expect(entries.filter((e:{key:string})=>e.key.startsWith(base)).map((e:{key:string})=>e.key).sort())
    .toEqual(saved.entries.map(e=>e.key).sort())
})
