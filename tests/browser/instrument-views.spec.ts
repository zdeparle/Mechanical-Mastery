import {test,expect} from '@playwright/test'
import {skills} from '../../src/course/catalog'

test('Change drawings and read numerical results without moving the apparatus',async({page:p,browserName})=>{
  test.setTimeout(225000)
  await p.setViewportSize({width:360,height:812})
  const appErrors:string[]=[]
  p.on('pageerror',e=>appErrors.push(e.name))
  const coverage=browserName==='chromium'||process.env.MM_ALL_RIGS==='1'
  const targets=skills.filter(s=>coverage||['03-01','07-03','10-04','12-02'].includes(s.id))
  for(const {id} of targets)await test.step(id,async()=>{
    await p.goto('/lab/'+id,{waitUntil:'domcontentloaded'})
    const panel=p.locator('main .instrument').first()
    const canvas=panel.locator('.rig-art canvas')
    const views=panel.getByRole('group',{name:'View',exact:true})
    const button=(name:string)=>views.getByRole('button',{name,exact:true})
    const timer=panel.getByRole('slider',{name:'Run position',exact:true})
    const ledger=panel.locator('dl.ledger')
    await expect(button('Machine')).toHaveAttribute('aria-pressed','true')
    await expect(canvas).toBeVisible()
    await timer.fill('0.417')
    await expect(timer).toHaveValue('0.417')
    await p.evaluate(()=>document.fonts.ready)
    const before=await ledger.innerText()
    const description=await canvas.getAttribute('aria-label')
    expect(description?.trim().length,id).toBeGreaterThan(8)
    const snapshot=()=>canvas.evaluate(async(c:HTMLCanvasElement)=>{
      await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)))
      const reduced=document.createElement('canvas')
      reduced.width=140; reduced.height=79
      const context=reduced.getContext('2d')!
      context.drawImage(c,0,0,140,79)
      const pix=context.getImageData(0,0,140,79).data
      let ink=0
      for(let k=0;k<pix.length;k+=4)if(pix[k+3]>150&&pix[k+1]<160)ink++
      return {ink,image:reduced.toDataURL()}
    })
    const a=await snapshot()
    expect(a.ink,id+' machine').toBeGreaterThan(30)
    await button('Diagram').press('Enter')
    await expect(button('Diagram')).toHaveAttribute('aria-pressed','true')
    const b=await snapshot()
    expect(b.ink,id+' diagram').toBeGreaterThan(30)
    expect(a.image!==b.image,id+' needs distinct views').toBe(true)
    await button('Readings only').press('Space')
    await expect(canvas).toHaveCount(0)
    await expect(ledger).toBeVisible()
    expect(await ledger.innerText(),id).toBe(before)
    await expect(timer).toHaveValue('0.417')
    await button('Machine').press('Enter')
    await expect(canvas).toHaveAttribute('aria-label',description!)
    await expect(timer).toHaveValue('0.417')
    expect(await ledger.innerText(),id).toBe(before)
    expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),id).toBeLessThanOrEqual(1)
    expect(appErrors,id).toEqual([])
  })
})
