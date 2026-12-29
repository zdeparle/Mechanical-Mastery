import {test} from 'node:test'
import assert from 'node:assert/strict'
import {transferable,type Entry} from '../../src/core/records'
import {earlierCases,extended} from '../../src/degree/extended'
import {blankStage,caseKey,caseHistory,caseProgress,checkStage,copies,copyUrl,initialReview,workingCopy} from '../../src/degree/cases/record'
import type {CaseEntry,CaseStage} from '../../src/degree/cases/types'

function memory(){
  const book=new Map<string,Entry>()
  return {
    entry<T>(key:string){return book.get(key) as Entry<T>|undefined},
    save(key:string,value:unknown){
      const e={key,value,at:book.size+1,rev:'review'}
      assert(transferable(e),key)
      book.set(key,e)
    }
  }
}

function solution(p:CaseStage){
  const entries=p.tasks.map(q=>String(q.kind==='number'?q.value:q.correct))
  return {...blankStage(entries.length),entries,argument:'Balance both totals at the indicated point.'}
}

test('all issued two-part exercises open in their own wording with the first checks intact',async()=>{
  const slots=new Set<string>()
  for(const row of [...extended,...earlierCases])for(const part of ['plan','main','transfer','rubric'] as const){
    const key=caseKey(row,part)
    assert(!slots.has(key));slots.add(key)
  }
  assert(earlierCases.length>=55)
  for(const old of earlierCases){
    const db=memory(),live=extended.find(e=>e.course===old.course&&e.week===old.week)!
    assert.equal(workingCopy(db,live),live)
    assert.equal(workingCopy(db,live,old.edition),live)
    assert.equal(caseHistory(db,live).main,false)
    const original=await old.read(),current=await live.read()
    assert.equal(original.title,current.title)
    db.save(caseKey(old,'plan'),'First draw the free body.')
    assert.equal(workingCopy(db,live),old)
    assert.equal(workingCopy(db,live,live.edition),live)
    assert.equal(caseHistory(db,live).main,false)
    for(const part of ['main','transfer'] as const){
      const before=original[part],now=current[part]
      assert.equal(before.tasks.length,now.tasks.length)
      for(const [i,q] of before.tasks.entries()){
        const t=now.tasks[i]
        assert.equal(q.kind,t.kind)
        if(q.kind==='choice'&&t.kind==='choice')assert.equal(q.correct,t.correct)
        if(q.kind==='number'&&t.kind==='number'){
          const {discrete,abs,rel,unit,...liveTask}=t
          const {discrete:prior,abs:a,rel:r,unit:u,...oldTask}=q
          assert.deepEqual(oldTask,liveTask)
          if(u!==unit){
            assert.equal(u,'')
            assert(['cost units','cost units/year'].includes(unit))
          }
          if(discrete&&!prior){
            assert.equal(abs,0)
            assert.equal(rel??0,0)
            assert(a>=0&&(r??0)>=0)
          }else assert.deepEqual([prior,a,r],[discrete,abs,rel])
        }
      }
      const first=checkStage(before,solution(before))
      assert.equal(first.first?.correct,old[part])
      assert.equal(first.first?.guided,false)
      db.save(caseKey(old,part),first)
      assert.equal(caseHistory(db,live)[part],true)
      const retry=checkStage(now,solution(now),caseHistory(db,live)[part])
      assert.equal(retry.first?.guided,true)
      db.save(caseKey(live,part),retry)
      assert.equal(workingCopy(db,live),live)
      assert.equal(workingCopy(db,live,old.edition),old)
      assert.equal(db.entry(caseKey(old,part))!.value,first)
    }
    const {stages}=caseProgress(db,live)
    assert.equal(stages.length,2)
    assert(stages.every(s=>s.checked&&s.independent&&!s.review))
    assert.deepEqual(copies(db,live),[old])
    assert(copyUrl(old).endsWith('?edition='+old.edition))
  }
})

test('a writing checklist or hint survives the move to a new edition without creating a grade',()=>{
  const old=earlierCases[0],live=extended.find(e=>e.course===old.course&&e.week===old.week) as CaseEntry
  const db=memory()
  db.save(caseKey(old,'rubric'),{...initialReview,opened:true,reflection:'Consider the approximation.'})
  assert.equal(workingCopy(db,live),old)
  assert.equal(caseHistory(db,live).main,false)
  const before=blankStage(old.main)
  before.hints[0]=true
  db.save(caseKey(old,'main'),before)
  assert.equal(caseHistory(db,live).main,true)
  assert.equal(caseHistory(db,live).transfer,true)
  assert.equal(workingCopy(memory(),live),live)
})
