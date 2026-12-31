import {test,expect,type Page} from '@playwright/test'
import {AxeBuilder} from '@axe-core/playwright'

const press=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).first().press('Enter')
async function inspect(p:Page,count:number){
  const data=p.locator('.observation-data'),plot=data.locator('.observation-plot')
  await expect(plot).toBeVisible()
  await expect(plot).toHaveAttribute('aria-hidden','true')
  await expect(plot.locator('circle')).toHaveCount(count)
  const table=p.getByRole('region',{name:'Problem data'})
  await expect(table.getByRole('row')).toHaveCount(count+1)
  await table.focus()
  await expect(table).toBeFocused()
  await p.evaluate(()=>document.fonts.ready)
  const layout=await plot.evaluate(el=>{
    const box=el.getBoundingClientRect()
    const dots=[...el.querySelectorAll('circle')].map(c=>c.getBoundingClientRect())
    const labels=[...el.querySelectorAll('text')].map(t=>t.getBoundingClientRect())
    return {
      clipped:[...dots,...labels].some(r=>r.left<box.left-1||r.right>box.right+1||r.top<box.top-1||r.bottom>box.bottom+1),
      collided:labels.some((r,i)=>labels.slice(i+1).some(b=>Math.min(r.right,b.right)-Math.max(r.left,b.left)>1&&Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top)>1)),
      pageOverflow:document.documentElement.scrollWidth>innerWidth+1,
    }
  })
  expect(layout).toEqual({clipped:false,collided:false,pageOverflow:false})
}

test('a sealed shear record shows the observations and keeps the moment calculation out of the drawing',async({page:p,browserName})=>{
  await p.setViewportSize({width:320,height:740})
  await p.goto('/test/06')
  await press(p,'Start test · Form A')
  await inspect(p,2)
  const data=p.locator('.observation-data')
  await expect(data.getByRole('columnheader')).toHaveText(['x (m)','Shear (N)'])
  await expect(data.getByRole('cell')).toHaveText(['0','30','2','0'])
  await expect(p.locator('main')).not.toContainText('90 N·m')
  const original=await data.innerHTML()
  await p.getByLabel('Final moment').fill('30')
  await p.reload()
  await expect(p.getByLabel('Final moment')).toHaveValue('30')
  expect(await data.innerHTML()).toBe(original)
  await expect(p.getByText('Worked answer',{exact:true})).toHaveCount(0)
  await p.getByLabel('Final moment').fill('90 N·m')
  expect(await data.innerHTML()).toBe(original)
  if(browserName==='chromium'){
    const accessibility=await new AxeBuilder({page:p}).include('.observation-data').analyze()
    expect(accessibility.violations.map(v=>v.id)).toEqual([])
  }
  await press(p,'Review answers')
  await press(p,'Submit test')
  await press(p,'Submit now')
  await p.locator('summary').filter({hasText:'1 · Shear and moment'}).press('Enter')
  await expect(p.getByText('Worked answer',{exact:true})).toBeVisible()
  await inspect(p,2)
})

test('strain increments and fractional pressure readings fit in both a notebook and a narrow column',async({page:p})=>{
  await p.goto('/settings')
  await press(p,'Dark')
  await expect(p.locator('html')).toHaveAttribute('data-theme','dark')
  for(const [chapter,form,index,count] of [['05','A',2,5],['10','B',6,2]] as const){
    await p.goto('/test/'+chapter+'?form='+form)
    await press(p,'Start test · Form '+form)
    await press(p,'Question '+index+', unanswered')
    for(const width of [320,390,1440]){
      await p.setViewportSize({width,height:800})
      await inspect(p,count)
    }
  }
})
