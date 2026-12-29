import {test} from 'node:test'
import assert from 'node:assert/strict'
import {handInRecord,newer,parseArchive,transferable} from '../../src/core/records'
import {courses} from '../../src/degree/catalog'
import {courseInventory} from '../../src/degree/inventory'
import {readiness} from '../../src/degree/readiness'
import {displayed} from '../../src/degree/choices'
import {evaluate} from '../../src/degree/mark'
import {entryKey,entryLink,formatAnswer,outcome,recordResponse,report,studyPlan} from '../../src/degree/entry/record'

test('a follow-up cannot replace the original result, even if synchronization arrives out of order',async()=>{
  const inventory=courseInventory()
  assert.equal(inventory.subjectsWithChecks,courses.length)
  assert.equal(inventory.entryQuestions,courses.length*6)
  const slots=new Set<string>(),positions=[0,0,0]
  for(const row of readiness){
    const skills=await row.read()
    assert.equal(row.skills.length,skills.length)
    for(const [index,e] of skills.entries()){
      const task=row.skills[index]
      assert.equal(task.title,e.skill)
      assert.match(task.edition,/^[a-f0-9]{12}$/)
      const replies=[]
      for(const [j,t] of e.checks.entries()){
        const stage=j?'followup':'initial'
        const goal=entryLink(row.course,index,stage)
        assert.equal(goal.includes('try=2'),!!j)
        for(const part of ['answer','hint','draft'] as const){
          const key=entryKey(row,index,stage,part)
          assert(!slots.has(key))
          slots.add(key)
          assert.equal(handInRecord(key),part!=='draft')
        }
        let value:string,bad:string
        if(t.kind==='choice'){
          const order=displayed(t)
          assert.deepEqual(order.map(o=>o.index).sort(),[0,1,2])
          const correct=order.findIndex(o=>o.index===t.correct)
          positions[correct]++
          value=String(t.correct)
          bad=String((1+t.correct)%3)
        }else{
          value=String(t.value);bad=String(t.slips![0].value)
          const width=Math.max(t.abs,(t.rel??0)*Math.abs(t.value))
          for(const sign of [-1,1]){
            const inside:number=t.value+sign*width*.999
            const outside:number=t.value+sign*(width?width*1.001+16*Number.EPSILON*Math.abs(t.value):1e-6)
            assert.equal(evaluate(t,String(inside)).state,'correct',t.prompt)
            assert.equal(evaluate(t,String(outside)).state,'miss',t.prompt)
          }
        }
        for(const entry of [value,bad,'']){
          for(const confidence of ['','unsure','sure'] as const)for(const hint of [true,false])for(const skip of [true,false]){
            const r=recordResponse(t,{entry,confidence},hint,skip)
            const expected=skip?'skip':!entry?'open':entry===bad?'miss':hint?'guided':confidence==='unsure'?'uncertain':'correct'
            assert.equal(outcome(t,r),expected,t.prompt)
            if(r)assert(transferable({key:entryKey(row,index,stage,'answer'),at:1,rev:'a',value:r}))
          }
        }
        const response=recordResponse(t,{entry:value,confidence:'sure'},false)!
        if(t.kind==='choice')assert.equal(formatAnswer(t,response),t.options[t.correct].text)
        replies.push(response)
      }
      assert.equal(report(e,undefined,replies[1]).followup,'open')
      const full=report(e,replies[0],replies[1])
      assert.equal(full.initial,'correct')
      assert.equal(full.followup,'correct')
      const plan=studyPlan(row.course,[full])
      assert(plan.includes(e.repair.url))
      replies.forEach((r,j)=>assert(plan.includes(formatAnswer(e.checks[j],r))))
    }
  }
  assert(positions.every(n=>n>=20&&n<=48))
})

test('archives and sync accept a first attempt once and reject manufactured grades and malformed skips',()=>{
  const row=readiness[0]
  const answer=entryKey(row,0,'initial','answer')
  const hint=entryKey(row,0,'initial','hint')
  const draft=entryKey(row,0,'initial','draft')
  const item=(key:string,value:unknown)=>({key,value,rev:'original',at:100})
  const first={entry:'11',confidence:'sure',helped:false,skipped:false}
  const skip={entry:'',confidence:'',helped:false,skipped:true}
  const records=[item(draft,{entry:'11',confidence:''}),item(answer,first),item(hint,true),
    item(entryKey(row,0,'followup','answer'),skip)]
  const archive={app:'mechanical-mastery',schema:2,exported:123,entries:records}
  assert.deepEqual(parseArchive(JSON.stringify(archive)),records)
  for(const record of records){
    assert.equal(newer({...record,at:101,rev:'next'},record),record.key===draft)
  }
  for(const value of [null,'11',false,{},[],{...first,entry:' '},{...first,confidence:'high'},{...first,entry:'a'.repeat(101)},
    {...first,score:1},{...first,helped:1},{...first,skipped:true},{...skip,confidence:'sure'}]){
    assert(!transferable(item(answer,value)))
    assert.throws(()=>parseArchive(JSON.stringify({...archive,entries:[item(answer,value)]})))
  }
  assert(!transferable(item(draft,first)))
  assert(!transferable(item(hint,false)))
  assert(!transferable(item(hint,null)))
  assert(!transferable(item(answer.replace(':01:',':02:'),first)))
  assert(!transferable(item(answer.replace('initial','madeup'),first)))
  assert(transferable(item(draft,null)))
})
