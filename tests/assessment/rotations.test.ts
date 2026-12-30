import test from 'node:test'
import assert from 'node:assert/strict'
import {papers} from '../../src/degree/papers'
import {begin,elapsedTime,resolvePaper,resultFor,sealedAt} from '../../src/degree/paper'
import {evaluate} from '../../src/degree/mark'
import type {Exercise} from '../../src/degree/types'
import changes from './rotations.json'
import words from './unit-word-editions.json'
import {beforeRevision} from './issueHistory'

test('elapsed time describes completed seconds, including brief and single-minute sittings',()=>{
  assert.equal(elapsedTime(4200,4600),'Less than a second')
  assert.equal(elapsedTime(4200,5500),'1 second')
  assert.equal(elapsedTime(4200,64199),'59 seconds')
  assert.equal(elapsedTime(4200,64200),'1 minute')
  assert.equal(elapsedTime(4200,65200),'1 minute, 1 second')
  assert.equal(elapsedTime(4200,6004200),'100 minutes')
})

function expandedUnits(a:Exercise,b:Exercise,name:string){
  assert(a.kind==='number'&&b.kind==='number',name)
  assert(typeof a.discrete==='object'&&typeof b.discrete==='object',name)
  for(const old of a.discrete.count)assert(b.discrete.count.includes(old),name)
  assert(b.discrete.count.length>a.discrete.count.length,name)
  assert.equal(new Set(b.discrete.count).size,b.discrete.count.length,name)
  for(const suffix of b.discrete.count){
    assert.equal(evaluate(b,b.value+' '+suffix).state,'correct',name+' '+suffix)
    assert.equal(evaluate(b,(b.value+0.1)+' '+suffix).state,'miss',name+' '+suffix)
  }
  assert.equal(evaluate(b,b.value+'%').state,'invalid',name)
}

function verifyAmendments(q:Exercise,r:Exercise,fields:string[],name:string){
  const expected=structuredClone(q)
  assert.equal(new Set(fields).size,fields.length,name)
  for(const key of fields){
    const step=/^solution\.(\d+)\.math$/.exec(key)
    if(step){
      const i=Number(step[1])
      assert(r.solution[i].math&&r.solution[i].math!==q.solution[i].math,name)
      expected.solution[i].math=r.solution[i].math
    }else if(key==='prompt'||key==='check'){
      assert(r[key]&&r[key]!==q[key],name)
      expected[key]=r[key]
    }else if(key==='discrete.count'){
      expandedUnits(q,r,name)
      assert(expected.kind==='number'&&r.kind==='number',name)
      expected.discrete=r.discrete
    }else if(key==='abs'&&!fields.includes('context')){
      assert(expected.kind==='number'&&q.kind==='number'&&r.kind==='number',name)
      const scale:Record<string,number>={'aero/final-a #4':0.00005,'measure/final-a #1':0.05,'mechatronics/final-b #11':0.00005}
      assert.equal(r.abs,scale[name],name)
      assert(r.abs>0&&r.abs<q.abs,name)
      expected.abs=r.abs
    }else if(key==='abs'||key==='context'){
      assert(expected.kind==='number'&&q.kind==='number'&&r.kind==='number',name)
      assert(q.abs>0&&q.context===undefined&&r.abs===0&&r.context==='length limit',name)
      assert.deepEqual(fields,['abs','context'],name)
      assert(['mm','μm'].includes(r.unit),name)
      expected.abs=0
      expected.context='length limit'
    }else assert.fail('Unchecked change '+key+' in '+name)
  }
  assert.deepEqual(r,expected,name)
}

test('a revised exam replaces exactly the reviewed questions and can still reopen the earlier sitting',async t=>{
  const slots=new Set<string>()
  let numerical=0,choice=0
  for(const {id,before,after,revisions,amendments} of changes){
    const [course,form]=id.split('/')
    const earlier=papers.find(p=>p.edition===before)
    assert(earlier&&!earlier.current,id)
    const next=words.find(w=>w.id===id&&w.before===after)
    const live=resolvePaper(papers,course,form,null)
    assert(live,id)
    const originalSeries=beforeRevision(live)
    assert.equal(originalSeries.edition,next?.after??after,id)
    const today=papers.find(p=>p.course===course&&p.id===form&&p.edition===after)
    assert(today&&(today===originalSeries)===!next,id)
    assert.equal(today.current,today===live,id)
    const original=await earlier.read()
    const current=await today.read()
    const saved=begin(earlier,'original',false,1_800_000_000_000)
    assert.equal(resolvePaper(papers,course,form,saved.id,saved),earlier)
    assert.equal(resolvePaper(papers.filter(p=>p.current),course,form,saved.id,saved),undefined)
    assert.equal(resolvePaper(papers,course,form,'different',saved),undefined)
    assert.equal(resolvePaper(papers,course,form,'',saved),undefined)
    assert.equal(resolvePaper(papers,course,form,saved.id,{...saved,minutes:saved.minutes+1}),undefined)
    assert.equal(resolvePaper(papers,course,form,saved.id,{...saved,rows:saved.rows.slice(1)}),undefined)
    const {questions:issued,...a}=original
    const {questions:revised,...b}=current
    assert.deepEqual(a,b,id)
    assert.equal(issued.length,revised.length)
    assert.equal(new Set(amendments.map(a=>a.slot)).size,amendments.length,id)
    assert(amendments.every(a=>a.slot>0&&a.slot<=issued.length&&a.fields.length),id)
    for(const [i,{week,task:q}]of issued.entries()){
      const name=id+' #'+(i+1)
      saved.rows[i].entry=String(q.kind==='number'?q.value:q.correct)
      const change=revisions.find(r=>r.slot===i+1)
      const fields=amendments.find(a=>a.slot===i+1)?.fields??[]
      if(!change){
        assert.equal(revised[i].week,week,name)
        verifyAmendments(q,revised[i].task,fields,name)
        continue
      }
      assert(!slots.has(name)&&change.because.trim().length>10,name)
      slots.add(name)
      const {week:w,task:r}=revised[i]
      assert.equal(w,week,name)
      assert.notEqual(r.prompt,q.prompt,name)
      assert(r.solution.length>=2&&r.check&&r.hint,name)
      if(q.kind==='number'&&r.kind==='number'){
        numerical++
        assert.equal(q.value,change.old,name)
        assert.equal(r.value,change.next,name)
        for(const k of ['unit','context','abs','rel'] as const)assert.deepEqual(r[k],q[k],name)
        if(fields.length){
          assert.deepEqual(fields,['discrete.count'],name)
          expandedUnits(q,r,name)
        }else assert.deepEqual(r.discrete,q.discrete,name)
        assert.equal(evaluate(q,String(q.value)).state,'correct',name)
        assert.equal(evaluate(r,String(r.value)).state,'correct',name)
        for(const slip of r.slips??[])assert.equal(evaluate(r,String(slip.value)).state,'miss',name)
      }else if(q.kind==='choice'&&r.kind==='choice'){
        choice++
        assert.equal(fields.length,0,name)
        assert.equal(q.correct,r.correct,name)
        assert.equal(q.options.length,r.options.length,name)
        assert(r.options.every(o=>o.feedback&&o.text),name)
        assert.notDeepEqual(q.options.map(o=>o.text),r.options.map(o=>o.text),name)
      }else assert.fail('Answer type changed in '+name)
    }
    const submitted=sealedAt(saved,saved.started+15000)
    const source=resolvePaper(papers,course,form,saved.id,submitted)
    assert(source&&!source.current)
    assert.equal(resultFor(submitted,await source.read()).right,issued.length)
  }
  assert.equal(numerical,65)
  assert.equal(choice,61)
  assert.equal(slots.size,changes.reduce((sum,r)=>sum+r.revisions.length,0))
  t.diagnostic(numerical+' numerical changes, '+choice+' choice changes on '+changes.length+' papers')
})

test('round only the final result and distinguish neighboring reported digits',async()=>{
  for(const [id,index,rounded,neighbor] of [
    ['aero/final-a',4,'0.3334','0.3335'],
    ['measure/final-a',1,'800.6 με','800.7 με'],
    ['mechatronics/final-b',11,'2.3775 A','2.3774 A']
  ] as const){
    const update=changes.find(r=>r.id===id)!
    const read=async(edition:string)=>(await papers.find(e=>e.edition===edition)!.read()).questions[index-1].task
    const old=await read(update.before),current=await read(update.after)
    assert.equal(evaluate(current,rounded).state,'correct',id)
    assert.equal(evaluate(current,neighbor).state,'miss',id)
    assert.equal(evaluate(old,neighbor).state,'correct',id)
  }
})
