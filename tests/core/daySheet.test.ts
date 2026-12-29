import assert from 'node:assert/strict'
import {test} from 'node:test'
import {dayPlan,makeDay,todayKey,todayRoute,updateTask} from '../../src/core/daily'
import {openDaySheet,taskSheet,ownsTask,sameTask} from '../../src/core/daySheet'
import {vault} from '../../src/core/vault'
import {assemble,quizPlan,type Sheet} from '../../src/core/sheets'
import {evidenceFor} from '../../src/core/study'
import {draftKey} from '../../src/core/cards'

function setup(id:string){
  const initial=makeDay(id,dayPlan(evidenceFor([]),30,'build'),'build',23)
  const active=updateTask(initial,0,{status:'skipped'},24)
  assert(vault.put(todayKey(id),active))
  assert.equal(active.tasks[1].kind,'quiz')
  return active
}
test('two open requests converge on one answer sheet while unrelated origins and timed plans stay separate',async()=>{
  const p=setup('parallel-01')
  const topic=quizPlan('06-03')
  const [a,b]=await Promise.all([openDaySheet(p,topic),openDaySheet(p,topic)])
  assert(a&&b)
  assert.equal(a.id,b.id)
  assert.equal(a.origin,todayRoute(p.id)+'&step=1')
  assert.equal(a.returnTo,todayRoute(p.id))
  assert.equal(vault.list<Sheet>('sheet:').filter(s=>s.value?.origin===a.origin).length,1)
  assert(ownsTask(p,1,a))
  assert(!ownsTask(p,1,{...a,origin:a.origin+'-other'}))
  assert(!ownsTask(p,1,{...a,kind:'cumulative'}))
  assert(!ownsTask(p,1,{...a,deadline:a.started+10000}))
  assert(!ownsTask(p,1,{...a,returnTo:'/practice'}))
  assert(!ownsTask(p,2,a))
  assert(!sameTask(p,{...p,created:10},1))
  assert(!sameTask(p,{...p,finished:40},1))
  assert(!sameTask(p,{...p,tasks:p.tasks.map(t=>({...t,skills:['03-04']}))},1))
  assert.equal(await openDaySheet(p,{...topic,timed:true}),undefined)
  assert.equal(taskSheet({...p,tasks:p.tasks.map(t=>({...t,sheet:a.id}))},1)?.id,a.id)
})
test('leaving a pending step takes precedence over a slow question load',async()=>{
  const p=setup('moving-02')
  const before=vault.list('sheet:').length
  const loading=openDaySheet(p,quizPlan('06-03'))
  const after=updateTask(p,1,{status:'skipped'})
  assert(vault.put(todayKey(p.id),after))
  assert.equal(await loading,undefined)
  assert.equal(vault.list('sheet:').length,before)
  assert.equal(vault.get(todayKey(p.id)),after)
})
test('an interrupted link recovers the original sheet without replacing the learner’s notes',async()=>{
  const p=setup('recover-03')
  const back=todayRoute(p.id)
  const saved=await assemble({...quizPlan('06-03'),origin:back+'&step=1',returnTo:back},[],'restored-sheet')
  saved.questions[0].notes='Keep the same cross section.'
  assert(vault.put(draftKey(saved.id),saved))
  const n=vault.list('sheet:').length
  const opened=await openDaySheet(p,quizPlan('06-03'))
  assert.equal(opened?.id,saved.id)
  assert.equal(opened?.questions[0].notes,'Keep the same cross section.')
  assert.equal(vault.list('sheet:').length,n)
})
test('a mismatched plan cannot expose questions from a separate skill',async()=>{
  const p=setup('mismatch-04')
  const n=vault.list('sheet:').length
  await assert.rejects(()=>openDaySheet(p,quizPlan('01-01')),/do not belong/)
  assert.equal(vault.list('sheet:').length,n)
  assert.equal(vault.get(todayKey(p.id)),p)
})
