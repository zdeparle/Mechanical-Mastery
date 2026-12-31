import {test} from 'node:test'
import assert from 'node:assert/strict'
import {getItem} from '../../src/bank'
import {dayPlan} from '../../src/core/daily'
import {assemble,finish,placementPlan} from '../../src/core/sheets'
import {reportGuide,sessionGoal} from '../../src/core/report'
import type {Attempt,Book,Mode,Submission} from '../../src/core/study'
import {answer,at,record} from '../recovery/examples'

async function check(){
  const s=await assemble(placementPlan(),[],'motion-check',at(0))
  s.questions[0].answer=s.questions[0].item.key
  return finish(s,'guest',at(0)+1000)
}
function plan(report:Submission,book:Book,chosen?:Mode,route='/session/'+report.id){
  const last={id:route.startsWith('/lab/')?route.slice(5):'01-03',route,name:report.title,detail:'',minutes:12}
  const mode=sessionGoal(book,chosen,last,report)
  const trial=dayPlan(book,15,mode,last,true,report).find(t=>t.kind==='trial')!
  return {mode,id:trial.skills[0],why:trial.why}
}

test('taking placement directly from Home supplies a starting point without overriding a chosen path',async()=>{
  const report=await check(),book=record(report.rows)
  const guidance=reportGuide(report.rows,book)
  assert.equal(guidance.step.id,'01-04')
  assert.deepEqual(plan(report,book),{mode:'refresh',id:'01-04',why:guidance.why})
  assert.equal(plan(report,book,'refresh').id,'01-04')
  assert.equal(plan(report,book,'build').id,'06-03')
  assert.equal(plan(report,book,'foundations').id,'01-01')
  assert.equal(plan(report,book,undefined,'/session/other').mode,'build')
  assert.equal(plan(report,book,undefined,'/lab/08-03').id,'08-03')
  assert.equal(book['01-03'].state,'In progress')
  assert.equal(sessionGoal(book), 'build')
})

test('a guess, missing answer, invalid response or disclosed solution cannot change the default route',async()=>{
  const report=await check(),a=report.rows[0]
  const examples:Attempt[]=[{...a,confidence:'guess'},{...a,prior:'question'},{...a,hints:1},
    {...a,answer:'',unsure:true,grade:{status:'unanswered',score:0,correct:false,feedback:''}},
    {...a,answer:'',grade:{status:'invalid',score:0,correct:false,feedback:''}}]
  for(const row of examples){
    const r={...report,rows:[row]}
    assert.equal(plan(r,record(r.rows)).mode,'build')
  }
  assert.equal(plan(report,record([])).mode,'build')
})

test('a newer independent result or a recent miss updates the plan without rewriting a placement report',async()=>{
  const report=await check(),old=JSON.stringify(report)
  const error=answer(await getItem('08-03','apply'),2,{error:0,confidence:'sure'})
  const current=record([...report.rows,error])
  assert.equal(plan(report,current).id,'08-03')
  assert.match(plan(report,current).why,/more recent check/)
  assert.equal(plan(report,current,'build').id,'06-03')
  const success=answer(await getItem('01-04','apply'),2)
  const support=answer(await getItem('01-04','concept'),1)
  const continued=record([...report.rows,success,support])
  assert.equal(continued['01-04'].state,'Independent')
  assert.notEqual(plan(report,continued).id,'01-04')
  const missed=answer(report.rows[0].item,0,{error:0,confidence:'sure'})
  const prior={...report,rows:[missed]}
  assert.equal(plan(prior,record([missed])).id,'01-03')
  const fixed=record([missed,answer(await getItem('01-03','apply'),1),answer(await getItem('01-03','concept'),2)])
  assert.equal(fixed['01-03'].state,'Independent')
  assert.notEqual(plan(prior,fixed).id,'01-03')
  assert.equal(JSON.stringify(report),old)
})
