import assert from 'node:assert/strict'
import test from 'node:test'
import {assemble,chapterPlan,examPlan,finish} from '../../src/core/sheets'
import {compareSubmission} from '../../src/core/attemptComparison'
import {evidenceFor,type Submission} from '../../src/core/study'
import {transferable} from '../../src/core/records'

const initial=1774000000000
async function attempts(cumulative=false,chapter='06'){
  const plan=cumulative?examPlan('A',true):chapterPlan(chapter,'A',true)
  const first=await assemble(plan,[],'paper-1',initial)
  for(const q of first.questions)q.answer=q.item.key
  const a=finish(first,'a',initial+61000)
  const second=await assemble(plan,a.rows,'paper-2',initial+86400000)
  for(const q of second.questions)q.answer=q.item.key
  const b=finish(second,'b',second.started+70000)
  return {a,b}
}
function result(a:Submission,b:Submission){
  return compareSubmission(b,[b,a],evidenceFor([...a.rows,...b.rows]))
}
test('line up re-ordered questions by task identity and preserve separate outcomes',async()=>{
  const {a,b}=await attempts()
  const miss={score:0,status:'incorrect',correct:false,feedback:'Try a different arm.'} as const
  a.rows[0].grade=miss
  a.rows[2].grade=miss
  b.rows[1].grade=miss
  b.rows[2].grade={...miss,status:'partial',score:.5}
  b.rows.reverse()
  const r=result(a,b)!
  assert.equal(r.pairs.length,8)
  assert.deepEqual(r.counts,{holding:5,recovered:1,revisit:1,unresolved:1})
  assert(r.pairs.every(p=>p.before.item.id===p.after.item.id))
  assert.equal(r.earlier.id,a.id)
})
test('blank, seen, helped, guessed and changed-format responses never become evidence of improvement',async()=>{
  const {a,b}=await attempts()
  a.rows[0].confidence='guess'
  b.rows[1].hints=1
  b.rows[2].try=2
  b.rows[3].grade={correct:false,status:'unanswered',score:0,feedback:''}
  b.rows[4].item=a.rows[4].item
  b.rows[5].item.version++
  b.rows[6].item.difficulty=1
  const r=result(a,b)!
  assert.deepEqual(r.excluded,{structure:2,omission:1,support:3,repeat:1})
  assert.equal(r.pairs.length,1)
  const exposure={...b.rows[7],id:'prior-hint',at:b.at-1,hints:1}
  const history=evidenceFor([...a.rows,...b.rows,exposure])
  assert.equal(compareSubmission(b,[a],history)?.pairs.length,0)
})

test('different boundary rules retain both marks without claiming a gain or loss',async()=>{
  for(const [chapter,id] of [['06','06-03-test1'],['08','08-02-test2']]){
    const {a,b}=await attempts(false,chapter)
    const earlier=a.rows.find(q=>q.item.id===id)!,later=b.rows.find(q=>q.item.id===id)!
    const matched=result(a,b)!
    assert.ok(matched.pairs.some(p=>p.before===earlier&&p.after===later))
    const old=earlier.item
    assert.ok(old.kind==='number'||old.kind==='vector')
    const fields=old.kind==='number'?[old.field]:old.fields
    for(const f of fields){
      assert.equal(f.boundary,'exact-v1')
      delete f.boundary
    }
    const changed=result(a,b)!
    assert.equal(changed.excluded.structure,matched.excluded.structure+1)
    assert.equal(changed.pairs.length,matched.pairs.length-1)
    assert.ok(!changed.pairs.some(p=>p.before===earlier||p.after===later))
    assert.equal(earlier.grade.score,1)
    assert.equal(later.grade.score,1)
  }
})
test('a changed setting rule preserves both hand-ins without making them evidence of a gain or loss',async()=>{
  const {a,b}=await attempts()
  const earlier=a.rows.find(r=>r.item.id==='06-03-test2')!
  const later=b.rows.find(r=>r.item.id===earlier.item.id)!
  const matched=result(a,b)!
  assert.ok(matched.pairs.some(p=>p.before===earlier&&p.after===later))
  assert.equal(earlier.item.grid,'whole-v1')
  delete earlier.item.grid
  const changed=result(a,b)!
  assert.equal(changed.excluded.structure,matched.excluded.structure+1)
  assert.equal(changed.pairs.length,matched.pairs.length-1)
  assert.equal(earlier.grade.score,1)
  assert.equal(later.grade.score,1)
  for(const value of [a,b])
    assert.ok(transferable({key:'submit:'+value.id,at:value.at,rev:'r0',value}))
})
test('compare only the last earlier matching form and a known identical duration, preserving old records',async()=>{
  const {a,b}=await attempts(true)
  assert.equal(b.limitSeconds,3600)
  assert.equal(result(a,b)?.pairs.length,24)
  assert(!result({...a,timed:false},b))
  assert(!result({...a,limitSeconds:1800},b))
  assert(!result({...a,form:'B'},b))
  assert(!result({...a,kind:'placement'},b))
  assert(!result({...a,at:b.at},b))
  assert(!result({...a,rows:a.rows.slice(1)},b))
  assert(!result({...a,rows:[a.rows[0],...a.rows.slice(0,-1)]},b))
  const book=evidenceFor([...a.rows,...b.rows])
  const latest={...a,id:'newer',at:a.at+500}
  assert.equal(compareSubmission(b,[a,b,{...a,id:'future',at:b.at+1},latest],book)?.earlier.id,'newer')
  assert(!compareSubmission(a,[a,b],book))
  delete a.limitSeconds
  assert(!result(a,b))
  assert(transferable({key:'submit:'+a.id,at:a.at,rev:'r0',value:a}))
  assert(transferable({key:'submit:'+b.id,at:b.at,rev:'r1',value:b}))
  assert(!transferable({key:'submit:'+b.id,at:b.at,rev:'r2',value:{...b,limitSeconds:-1}}))
  assert.equal(result({...a,timed:false},{...b,timed:false,limitSeconds:undefined})?.pairs.length,24)
})
