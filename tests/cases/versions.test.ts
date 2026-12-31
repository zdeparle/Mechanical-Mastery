import {test} from 'node:test'
import edits from './edited.json' with {type:'json'}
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
    const id=old.course+'/'+old.week
    const change=edits.scores[id as keyof typeof edits.scores]
    // Preserve the original comparisons between older editions. Compare the
    // most recent transition separately with its list of changed inputs.
    const last=change&&change.before!==change.after?
      earlierCases.find(e=>e.course===old.course&&e.week===old.week&&e.edition===change.before):undefined
    if(change&&change.before!==change.after)assert(last,id)
    const baseline=last?await last.read():current
    assert.equal(original.title,current.title)
    db.save(caseKey(old,'plan'),'First draw the free body.')
    assert.equal(workingCopy(db,live),old)
    assert.equal(workingCopy(db,live,live.edition),live)
    assert.equal(caseHistory(db,live).main,false)
    for(const part of ['main','transfer'] as const){
      const before=original[part],now=current[part]
      assert.equal(before.tasks.length,now.tasks.length)
      for(const [i,q] of before.tasks.entries()){
        const t=baseline[part].tasks[i]
        assert.equal(q.kind,now.tasks[i].kind)
        assert.equal(q.kind,t.kind)
        if(q.kind==='choice'&&t.kind==='choice')assert.equal(q.correct,t.correct)
        if(old!==last&&q.kind==='number'&&t.kind==='number'){
          const {discrete,abs,rel,unit,...liveTask}=t
          const {discrete:prior,abs:a,rel:r,unit:u,...oldTask}=q
          const key=old.course+'/'+old.week+'/'+part+'/'+(i+1)
          const notes=edits.continuity[key as keyof typeof edits.continuity]
          // An editorial change can leave the score and edition identical.
          // In those cases compare both full texts before ignoring the change.
          if(notes){
            for(const [name,diff] of Object.entries(notes)){
              assert(['check','hint','solution','slips'].includes(name))
              const field=name as 'check'|'hint'|'solution'|'slips'
              if(field==='slips')assert.deepEqual(q.slips?.map(s=>s.value),t.slips?.map(s=>s.value))
              assert.deepEqual(JSON.parse(JSON.stringify([oldTask[field],liveTask[field]])),diff,key)
              Object.assign(oldTask,{[name]:liveTask[field]})
            }
          }
          const gain=key==='circuits/14/transfer/1'
          const width=key==='graphics/07/transfer/1'
          const failures=key==='capstone1/07/main/3'
          const revisedMath:Record<string,[number,string,string]>={
            'materials/07/transfer/1':[0,String.raw`100\frac{0.24(1.638)+0.04(5.206)}{1.638+5.206}=8.787\%`,
              String.raw`\frac{0.24(1.638)+0.04(5.206)}{1.638+5.206}\approx8.787\%`],
            'manufacture/14/main/1':[1,String.raw`s_A=100(0.753/60.700)=1.24053\%`,
              String.raw`s_A=\frac{0.753}{60.700}\approx1.24053\%`]
          }
          if(revisedMath[key]){
            const [step,from,to]=revisedMath[key]
            assert.equal(oldTask.solution[step].math,from)
            assert.equal(liveTask.solution[step].math,to)
            oldTask.solution=oldTask.solution.map((s,index)=>index===step?{...s,math:to}:s)
          }
          if(key==='chemistry/07/main/1'){
            assert.equal(q.unitWords,undefined)
            assert.equal(t.unitWords,'v1')
            oldTask.unitWords=t.unitWords
          }
          if(width){
            assert.equal(q.context,undefined)
            assert.equal(t.context,'length limit')
            assert.equal(q.value,24.05)
            assert.equal(abs,0)
            assert(a>abs)
            oldTask.context=t.context
          }
          if(gain){
            assert.equal(q.value,310/23)
            assert.equal(t.value,q.value)
            assert.equal(t.label,q.label)
            assert.equal(t.math,q.math)
            assert.deepEqual(t.slips,q.slips)
            assert.equal(t.hint,q.hint)
            assert.equal(t.abs,0.000005)
            assert(t.abs<=q.abs)
          }else assert.deepEqual(oldTask,liveTask)
          if(u!==unit){
            const revised:Record<string,string>={'circuits/14/transfer/1':'V/V','fracture/07/main/3':'load cycles','capstone2/14/transfer/2':'score points'}
            if(revised[key])assert.equal(unit,revised[key])
            else{
              assert.equal(u,'')
              assert(['cost units','cost units/year'].includes(unit))
            }
          }
          if(gain){
            assert.deepEqual([prior,r],[discrete,rel])
          }else if(width){
            assert.deepEqual([prior,r],[discrete,rel])
          }else if(failures&&prior){
            assert.deepEqual(prior,{count:['failure','failures','attempt','attempts']})
            assert.deepEqual(discrete,{count:['failure','failures','failed attempt','failed attempts','unsuccessful attempt','unsuccessful attempts']})
            assert.deepEqual([a,r],[abs,rel])
          }else if(discrete&&!prior){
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
