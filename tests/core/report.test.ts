import {test} from 'node:test'
import assert from 'node:assert/strict'
import {getItem} from '../../src/bank'
import {assemble,finish,placementPlan,response} from '../../src/core/sheets'
import {reportGuide,mismatch} from '../../src/core/report'
import {evidenceFor} from '../../src/core/study'
import type {Attempt} from '../../src/core/study'
import {transferable} from '../../src/core/records'

async function answers(...ids:string[]){
  const s=await assemble(placementPlan(),[],'placement-audit',1777000000000)
  s.questions=await Promise.all(ids.map(async id=>{
    const item=await getItem(id,'diagnostic')
    return {...response(item),answer:item.key}
  }))
  return finish(s,'first',s.started+3000).rows
}
const miss=(a:Attempt):Attempt=>({...a,grade:{status:'incorrect',score:0,correct:false,feedback:'Revisit this step.'}})
test('a miss and a miss on its prerequisite lead back to the tested foundation',async()=>{
  const [advanced,early,other]=await answers('06-03','06-02','01-02')
  const rows:Attempt[]=[miss(other),{...miss(advanced),confidence:'sure'},miss(early)]
  const plan=reportGuide(rows,evidenceFor(rows))
  assert.deepEqual(plan.repairs,['06-03','01-02','06-02'])
  assert.equal(plan.step.id,'06-02')
  assert.equal(plan.certain.length,1)
  assert.equal(plan.unsampled.length,45)
  assert(plan.why.includes('Bending stress and deflection'))
})
test('a guess points to fresh practice while a direct success can open an adjacent idea',async()=>{
  const [a]=await answers('01-01')
  const guess:Attempt={...a,confidence:'guess'}
  const one=reportGuide([guess],evidenceFor([guess]))
  assert.equal(one.step.id,'01-01')
  assert.deepEqual(one.guessed,[guess])
  assert(mismatch(guess))
  assert(!mismatch(a))
  assert.deepEqual(one.showed,[])
  const plan=reportGuide([a],evidenceFor([a]))
  assert.equal(plan.step.id,'01-02')
  assert.deepEqual(plan.showed,['01-01'])
  assert.equal(evidenceFor([a])['01-01'].state,'In progress')
})
test('only an explicit unsure response is so labeled, including after serialization',async()=>{
  const sheet=await assemble(placementPlan(),[],'placement-archive')
  sheet.questions[0].confidence='guess'
  const blank=finish(sheet,'study',sheet.started+1)
  const guide=reportGuide(blank.rows,evidenceFor(blank.rows))
  assert.equal(guide.unsure.length,0)
  assert.equal(guide.skipped.length,1)
  sheet.questions[0].unsure=true
  const report=finish(sheet,'study',sheet.started+2)
  const record={key:'submit:'+sheet.id,at:report.at,rev:'abc',value:report}
  assert(transferable(record))
  const unsure=reportGuide(report.rows,evidenceFor(report.rows))
  assert.equal(unsure.unsure.length,1)
  assert.equal(unsure.skipped.length,0)
  assert.equal(unsure.unsampled.length,47)
  assert.equal(unsure.tried.length,0)
  const legacy=structuredClone(record)
  delete legacy.value.rows[0].unsure
  assert(transferable(legacy))
  assert(!transferable({...record,value:{...report,rows:[{...report.rows[0],unsure:'untyped'}]}}))
})
