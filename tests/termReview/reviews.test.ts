import {test} from 'node:test'
import assert from 'node:assert/strict'
import {unitChoices,convertQuantity} from '../../src/bank/units'
import {newer,handInRecord,parseArchive,transferable,type Entry} from '../../src/core/records'
import {validPayload} from '../../src/core/payload'
import {termReviews} from '../../src/degree/termReview'
import {guides,key,history,readWork,storeWork,report,reviewUrl} from '../../src/degree/termReview/record'
import {findStudy} from '../../src/degree/discovery'
import {courses} from '../../src/degree/catalog'
import {checkStage,blankStage,initialReview} from '../../src/degree/cases/record'
import {evaluate} from '../../src/degree/mark'
import {benchmarks} from './proof'

function near(a:number,b:number){
  assert(Number.isFinite(a)&&Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(b)),a+' vs '+b)
}
// The independent calculation can land a few ULPs either side of an
// exact decimal root. Check its distance before submitting the printed
// value. Nearby decimal strings are exercised separately in limits.json.
function printed(x:number){
  const text=String(Number(x.toPrecision(12)))
  assert(Math.abs(x-Number(text))<=Math.abs(x)*5.1e-12)
  return text
}
test('independent models reproduce the decisions, diagnostic calculations and unit conversions in every term',async()=>{
  const solutions=benchmarks()
  let tasks=0,numbers=0,options=0,slips=0,alts=0
  for(const row of termReviews){
    const p=await row.read()
    assert.deepEqual(p.subjects.map(s=>s.course).sort(),courses.filter(c=>c.term===row.term).map(c=>c.id).sort())
    assert.equal(findStudy(p.title)[0]?.href,reviewUrl(p.term))
    for(const phase of ['first','revision'] as const){
      const answers=solutions[p.term][phase],s=p[phase]
      assert.equal(row[phase],answers.length)
      for(const [i,q] of s.tasks.entries()){
        const ref=answers[i]
        assert.equal(evaluate(q,'').state,'invalid')
        if(q.kind==='number'){
          assert('unit' in ref)
          assert.equal(q.unit,ref.unit)
          near(q.value,ref.value)
          const exact=q.context==='length limit'||q.context==='specified limit'
          if(exact)assert.equal(Number(printed(ref.value)),q.value,q.prompt)
          assert.equal(evaluate(q,exact?printed(ref.value):String(ref.value)).state,'correct',q.prompt)
          for(const unit of unitChoices(q.unit)){
            const converted=convertQuantity(q.value,q.unit,unit)
            const written=(exact?printed(converted):converted)+' '+unit
            assert.equal(evaluate(q,written).state,'correct',q.prompt+' '+written)
            alts++
          }
          assert.equal(evaluate(q,q.value+' kg·m²').state,'invalid')
          const tol=Math.max(q.abs,Math.abs(q.value)*(q.rel??0))
          for(const sign of [-1,1])assert.equal(evaluate(q,String(q.value+sign*(tol*1.0001+1e-9))).state,'miss')
          for(const [index,slip] of q.slips!.entries()){
            near(slip.value,ref.slips[index])
            const result=evaluate(q,String(slip.value))
            assert.equal(result.state,'miss',q.prompt)
            assert.equal(result.note,slip.feedback)
            slips++
          }
          numbers++
        }else{
          assert('correct' in ref)
          assert.equal(q.correct,ref.correct,q.prompt)
          for(const [j,o] of q.options.entries()){
            const answer=evaluate(q,String(j))
            assert.equal(answer.state,ref.correct===j?'correct':'miss')
            assert.equal(answer.note,o.feedback)
            options++
          }
        }
        tasks++
      }
    }
  }
  assert.deepEqual([tasks,numbers,options,slips],[59,41,54,82])
  assert(alts>=185)
})

function profile(){
  const store=new Map<string,Entry>()
  let time=1
  return {store,entry:<T,>(k:string)=>store.get(k) as Entry<T>|undefined,
    put:<T,>(k:string,value:T)=>{
      const next={key:k,at:++time,rev:'r'+time,value}
      if(!transferable(next)||!newer(next,store.get(k)))return false
      store.set(k,next)
      return true
    }}
}
test('a correction on one device and a draft on another preserve the actual first decision',async()=>{
  const db=profile(),r=termReviews[0],p=await r.read()
  const slot=key(r,'first')
  const attempt=checkStage(p.first,{...blankStage(r.first),entries:['10 mrad','24.52822','56.9222','1'],argument:'Light at the end of its travel.'})
  assert.equal(attempt.first?.correct,3)
  storeWork(db,r,'first',attempt)
  const original=db.entry(slot+'-first')!
  const revision=checkStage(p.first,{...attempt,argument:'Allow the full arc error.',entries:['0.020 rad',...attempt.entries.slice(1)]})
  assert.equal(revision.tries,2)
  storeWork(db,r,'first',revision)
  assert.equal(readWork(db,r,'first',p.first).tries,2)
  assert.equal(db.entry(slot+'-first'),original)
  assert(!db.put(slot+'-first',{...attempt.first,argument:'Something else.'}))
  assert(!db.put(slot+'-first',null))
  db.store.delete(slot)
  assert.deepEqual(readWork(db,r,'first',p.first),attempt)
  const draft={...blankStage(r.first),argument:'Another tab',entries:['17','','','']}
  storeWork(db,r,'first',draft)
  const blended=readWork(db,r,'first',p.first)
  assert.deepEqual(blended.first,attempt.first)
  assert.equal(blended.argument,draft.argument)
  assert.deepEqual(blended.last,attempt.entries)
  assert.deepEqual(blended.entries,draft.entries)
  assert(history(db,r).recent.startedB)
  assert(!history(db,r).recent.both)
  const imported=parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries:[...db.store.values()]}))
  assert.equal(imported.length,2)
})

test('the changed brief stays private to the second round and prior help survives a missing draft',async()=>{
  for(const r of termReviews){
    const p=await r.read(),a=blankStage(r.first),b=blankStage(r.revision),db=profile()
    const begin=report(r,p,'look at both limits',a,b,initialReview,'private extension')
    assert(!begin.includes(p.revision.brief))
    assert(!begin.includes('private extension'))
    const slot=key(r,'first')
    storeWork(db,r,'first',{...a,hints:a.hints.map((_,i)=>i===1)})
    assert(guides(db,slot))
    assert(!history(db,r).active.startedB)
    storeWork(db,r,'first',{...a,viewed:true})
    db.store.delete(slot)
    assert(guides(db,slot))
    assert(history(db,r).active.startedB)
    const viewed=readWork(db,r,'first',p.first)
    assert(viewed.viewed&&!viewed.first)
    assert(report(r,p,'',viewed,b,initialReview,'').includes(p.revision.brief))
    storeWork(db,r,'revision',{...b,viewed:true})
    assert(history(db,r).active.both)
    assert.equal(history(db,r).active.count,0)
    assert.equal(history(db,r).active.returnTo,reviewUrl(r.term)+'#transfer')
    assert(db.put(key(r,'rubric'),{opened:true,reflection:'Keep the bound.',checked:[true,false,false]}))
    assert(db.put(key(r,'extension'),'estimate'))
    assert(history(db,r).active.returnTo.endsWith('#extension'))
    const next={...r,previous:[r],edition:'000000000000'}
    assert.equal(history(db,next).active.row,r)
    assert(history(db,next,next.edition).oldHelp)
    assert.equal(history(db,next,next.edition).active.count,0)
    assert.equal(history(db, next,next.edition).active.startedB,false)
  }
})

test('malformed imports cannot replace first submissions or invent more tasks',()=>{
  const row=termReviews[0],slot=key(row,'first')
  const record={argument:'decision',entries:['1','2','3','0'],correct:3,guided:false}
  assert(validPayload(slot+'-first',record))
  assert(handInRecord(slot+'-open')&&handInRecord(slot+'-help')&&handInRecord(slot+'-first'))
  assert(!handInRecord(slot))
  for(const patch of [{argument:' '},{entries:['10']},{entries:['1','2','3',' ']},{guided:0},{correct:5},{extra:1}]){
    assert(!validPayload(slot+'-first',{...record,...patch}))
  }
  assert(!validPayload(slot+'-open',false))
  assert(!validPayload(slot+'-help',null))
  assert(!validPayload(slot,blankStage(5)))
  assert(!validPayload(slot+'-foreign',true))
  assert(!validPayload(key(row,'plan'),'x'.repeat(2401)))
  assert(!validPayload(key(row,'rubric'),{...initialReview,reflection:'premature'}))
})
