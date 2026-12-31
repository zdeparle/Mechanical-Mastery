import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {investigations} from '../../src/degree/investigations'
import {viewAt} from '../../src/degree/labs/sequence'
import {analysisTable,analyze} from '../../src/degree/labs/statistics'
import {csv,readSelection} from '../../src/degree/labs/record'
import {labReport} from '../../src/degree/labs/report'
import {FitResults,Observations} from '../../src/degree/labs/Table'

async function open(course:string,week:string){
  const row=investigations.find(r=>r.course===course&&r.week===week)!
  const lab=await row.read()
  return (x:number,y:number,mask='1'.repeat(row.rows),stage=row.trials)=>{
    const view=viewAt(row,lab,stage)
    const selection={x,y,mask}
    const r=analysisTable(row,view.table)
    const selected=readSelection(r,selection)
    const result=analyze(r,selection)
    const html=renderToStaticMarkup(createElement(FitResults,{r,selected,result}))
    const report=()=>labReport(row,lab,view,{selection,replies:[],answers:[],report:''})
    return {r,selected,result,html,view,report}
  }
}

test('an unknown activity ratio cannot become a calibration zero in either axis or a restored report',async()=>{
  const sample=await open('chemistry','13')
  for(const [x,y] of [[1,2],[2,1],[0,1]]){
    const {selected,result,html,report,view}=sample(x,y)
    assert.equal(selected.mask,'11110')
    assert.equal(result?.n,4)
    assert.equal(result?.fit?.values[4].residual,null)
    assert.equal(result?.fit?.values[4].predicted===null,x===1)
    assert.match(html,/Unknown ratio/)
    assert.match(report(),/Rows · 1, 2, 3, 4\n/)
    assert(csv(view.table).includes('5,0,19.021,-16.621'))
  }
  const volts=sample(2,3)
  assert.equal(volts.selected.mask,'11111')
  assert.equal(volts.result?.n,5)
  assert.match(volts.report(),/Rows · 1, 2, 3, 4, 5\n/)
  assert.doesNotMatch(volts.html,/Unknown ratio/)
  const before=sample(1,2,'11111',1)
  assert.equal(before.selected.mask,'11110')
  assert.doesNotMatch(before.html,/19\.021|16\.621/)
})

test('settled voltages have no transient time, while the measured t = 0 sample is eligible',async()=>{
  const sweep=await open('physics2','06')
  const opening=sweep(2,3,'11111111',0)
  assert.equal(opening.selected.mask,'00000000')
  assert.match(opening.html,/no complete pair/)
  const complete=sweep(2,3)
  const rows=renderToStaticMarkup(createElement(Observations,{
    r:complete.view.table,selection:complete.selected,eligible:complete.selected.mask
  }))
  assert.equal(rows.match(/disabled=""/g)?.length,3)
  assert.equal(rows.match(/checked=""/g)?.length,5)
  for(const [x,y] of [[2,3],[3,2]]){
    const {result,selected,html,report}=sweep(x,y)
    assert.equal(selected.mask,'00011111')
    assert.equal(result?.n,5)
    assert.equal(result?.fit?.values[3].used,true)
    assert.match(html,/No sample time/)
    assert.match(report(),/Rows · 4, 5, 6, 7, 8\n/)
  }
  assert.equal(sweep(0,3).selected.mask,'11111111')
  assert.equal(sweep(0,3,'11111111',0).selected.mask,'11000000')
})

test('the residual table preserves observed ticks and distinguishes near-perfect correlation from an exact line',async()=>{
  const clocks=await open('computing','08')
  const mask='111111110000'
  const opening=clocks(1,2,mask,0)
  assert.doesNotMatch(opening.html,/1000090007/)
  assert.match(opening.html,/Response reserved/)
  assert.match(opening.html,/Extrapolation/)
  const {html,result}=clocks(1,2,mask)
  assert.match(html,/1000090007/)
  const r2=html.match(/R² for selected rows<\/dt><dd>([^<]+)<\/dd>/)?.[1]
  assert(r2&&Number(r2)<1&&Number(r2)>.999999)
  const shown=html.match(/<td>1000090007<\/td><td>([^<]+)<\/td><td>([^<]+)<\/td>/)
  assert(shown)
  const [,predicted,residual]=shown
  assert(Math.abs(1000090007-Number(predicted)-Number(residual))<.0001)
  assert.equal(result?.fit?.slope,opening.result?.fit?.slope)
  assert.equal(result?.fit?.intercept,opening.result?.fit?.intercept)
  assert.equal(result?.fit?.values[8].predicted,opening.result?.fit?.values[8].predicted)
  assert.equal(opening.result?.fit?.values[8].residual,null)
  const grid=await open('numerical','12')
  assert.match(grid(0,1).html,/21\.54681396484375/)
})
