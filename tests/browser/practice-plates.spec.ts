import {test,expect} from '@playwright/test'
import {getItem,grade,type Slot} from '../../src/bank'
import {present,response,type Sheet} from '../../src/core/sheets'
import {parseArchive} from '../../src/core/records'
import {readFileSync} from 'node:fs'
const original=JSON.parse(readFileSync('tests/bank/practice-first.json','utf8')) as typeof import('../bank/practice-first.json')

test('restored practice sheets keep all nine apparatuses, their dimensions and keyboard enlargement',async({page,baseURL,browserName})=>{
  test.skip(!baseURL||!/^http:\/\/(127\.0\.0\.1|localhost):/.test(baseURL),'Disposable local browser only.')
  test.setTimeout(100000)
  const now=Date.now()
  const entries=[]
  for(const [i,{q}] of original.entries()){
    const item=await getItem(q.skill,q.slot as Slot,q.seed,q.form as 'A'|'B')
    expect(item.figure?.kind).toBe('table')
    const id='instrument'+i
    const saved:Sheet=present({id,version:2,title:'Studio exercise',kind:'mix',form:item.form,started:now,
      deadline:0,origin:'',returnTo:'',index:0,review:false,finished:0,questions:[response(item)]},now)
    entries.push({key:'sheet:'+id,rev:'study',at:now,value:saved})
  }
  const data=JSON.stringify({app:'mechanical-mastery',schema:2,entries})
  expect(parseArchive(data)).toHaveLength(18)
  await page.goto('/settings#data')
  await page.getByLabel('Progress export').setInputFiles({name:'equipment.json',mimeType:'application/json',buffer:Buffer.from(data)})
  await page.getByRole('button',{name:'Merge work',exact:true}).press('Enter')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  const seen=new Set<string>()
  for(const [i,entry] of entries.entries()){
    const item=entry.value.questions[0].item
    const f=item.figure
    if(f?.kind!=='table'||!f.apparatus)throw Error('Missing drawing for '+item.id)
    seen.add(f.apparatus)
    const width=i%2?1440:320
    await page.setViewportSize({width,height:930})
    await page.goto('/session/'+entry.value.id)
    await expect(page.getByRole('heading',{name:item.stem,exact:true})).toBeVisible()
    const plate=page.locator('.practice-reading')
    const figure=plate.getByRole('img',{name:f.alt,exact:true})
    await expect(figure).toBeVisible()
    await page.evaluate(()=>document.fonts.ready)
    if(process.env.MM_PLATE_DIR&&browserName==='chromium')await figure.screenshot({path:process.env.MM_PLATE_DIR+'/'+f.apparatus+'-'+i%2+'.png'})
    const layout=await figure.locator('text').evaluateAll(nodes=>{
      const boxes=nodes.map(n=>(n as SVGGraphicsElement).getBBox())
      const view=(nodes[0] as SVGGraphicsElement).ownerSVGElement!.viewBox.baseVal
      return boxes.flatMap((b,i)=>{
        const faults=[]
        if(b.x<0||b.x+b.width>view.width||b.y<0||b.y+b.height>view.height)faults.push(nodes[i].textContent+' outside')
        for(let j=0;j<i;j++){
          const a=boxes[j]
          const x=Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x)
          const y=Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y)
          if(x>1&&y>1)faults.push(nodes[i].textContent+' touches '+nodes[j].textContent)
        }
        return faults
      })
    })
    expect.soft(layout,item.id+' '+item.form).toEqual([])
    await plate.getByText('Read the measurements',{exact:true}).press('Enter')
    const table=plate.getByRole('table')
    await expect(table.getByRole('cell')).toHaveText(f.rows.flat())
    await plate.getByText(/Enlarge diagram/).first().press('Enter')
    const viewport=plate.locator('.plate-paper')
    if(width===320){
      expect(await viewport.evaluate(e=>e.scrollWidth>e.clientWidth)).toBeTruthy()
      await viewport.press('End')
      await expect.poll(()=>viewport.evaluate(e=>e.scrollLeft)).toBeGreaterThan(0)
    }
    await plate.getByText(/Fit full diagram/).first().press('Enter')
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
    expect(grade(item,item.key).correct).toBeTruthy()
  }
  expect(seen.size).toBe(9)
})
