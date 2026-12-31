import {test,expect,type Page} from '@playwright/test'

const press=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).first().press('Enter')
async function start(p:Page,chapter:string,index:number){
  await p.setViewportSize({width:320,height:740})
  await p.goto('/test/'+chapter)
  await press(p,'Start test · Form A')
  await press(p,'Question '+index+', unanswered')
}
async function submit(p:Page){
  await press(p,'Review answers')
  await expect(p.getByText(/format check|Worked answer|Incorrect|Partly correct/i)).toHaveCount(0)
  await press(p,'Submit test')
  await press(p,'Submit now')
}

test('a near miss stays sealed, survives reload and is marked at the two torque limits',async({page:p})=>{
  await start(p,'08',2)
  const low=p.getByLabel('Lower torque'),high=p.getByLabel('Upper torque')
  for(const input of [low,high])await expect(input).toHaveAccessibleDescription(/exact result.*12 significant digits/)
  await low.fill('26.3 N·m')
  await high.fill('32.1 N·m')
  await p.reload()
  await expect(low).toHaveValue('26.3 N·m')
  await expect(high).toHaveValue('32.1 N·m')
  await expect(p.locator('main')).not.toContainText(/26\.4|Keep all digits|32 N·m/)
  await expect(p.locator('main [aria-invalid=true]')).toHaveCount(0)
  await submit(p)
  await p.locator('summary').filter({hasText:'2 · Bolt stretch'}).press('Enter')
  await expect(p.getByText(/Lower torque.*Keep all digits/)).toBeVisible()
  await expect(p.getByText(/T ≥.*26\.4 N·m.*32 N·m/)).toBeVisible()
  await expect.poll(()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
})

test('an irrational shaft limit earns a numerical estimate and explains conservative rounding separately',async({page:p})=>{
  await start(p,'05',7)
  const answer=p.getByLabel('Torque limit')
  await expect(answer).toHaveAccessibleDescription(/Estimate the maximum within ±0.05%/)
  await answer.fill('94.248')
  await expect(p.locator('main')).not.toContainText(/round down|94\.2478/)
  await submit(p)
  await p.locator('summary').filter({hasText:'7 · Shear and torsion'}).press('Enter')
  await expect(p.getByText('Approximately 94.2478 N·m',{exact:true})).toBeVisible()
  await expect(p.getByText(/round down to stay within the maximum/)).toBeVisible()
})
