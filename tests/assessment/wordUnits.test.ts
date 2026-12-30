import test from 'node:test'
import {beforeRevision} from './issueHistory'
import assert from 'node:assert/strict'
import {papers} from '../../src/degree/papers'
import {begin,resolvePaper,resultFor,sealedAt,syntax,paperKey,handInKey} from '../../src/degree/paper'
import {convertedReading,evaluate} from '../../src/degree/mark'
import {wordEntry,withWords} from '../../src/degree/unitWords'
import type {Exercise} from '../../src/degree/types'
import {validPayload} from '../../src/core/payload'
import {parseArchive,transferable} from '../../src/core/records'
import changes from './unit-word-editions.json'

const started=1_810_000_000_000
const publicOnly=(q:Exercise)=>new Proxy(q,{get(obj,field){
  if(['value','correct','check','hint','solution','slips'].includes(String(field)))throw Error('Preflight read '+String(field))
  return Reflect.get(obj,field)
}})
function transfer(key:string,value:unknown){
  const entry={key,value,at:started+10,rev:'rev1'}
  assert(validPayload(key,value))
  assert(transferable(entry))
  const text=JSON.stringify({schema:2,app:'mechanical-mastery',entries:[entry]})
  assert.deepEqual(parseArchive(text),[entry])
}

test('written units travel with the published scoring contract and leave older attempts intact',async()=>{
  const newIds=new Set(changes.map(o=>o.after))
  const legacy=papers.filter(p=>!newIds.has(p.edition))
  let touched=0
  for(const {id,before,after,slots,examples} of changes){
    const [course,form]=id.split('/')
    const a=papers.find(e=>e.edition===before)
    const live=resolvePaper(papers,course,form,null)
    assert(live,id)
    const b=beforeRevision(live)
    assert(a&&!a.current&&a.course===course&&a.id===form)
    assert.equal(b.edition,after,id)
    assert.equal(new Set(slots).size,slots.length)
    assert.equal(resolvePaper(legacy,course,form,'missing-attempt'),undefined)
    assert.equal(slots.length,examples.length)
    const older=await a.read(),current=await b.read()
    const expected=structuredClone(older)
    const past=begin(a,'past-unit-answer',true,started)
    const now=begin(b,'fresh-unit-answer',true,started)
    for(const [j,slot] of slots.entries()){
      const i=slot-1, prior=older.questions[i].task,task=current.questions[i].task
      assert(prior.kind==='number'&&task.kind==='number')
      assert.equal(prior.unitWords,undefined)
      assert.equal(task.unitWords,'v1')
      Object.assign(expected.questions[i].task,{unitWords:'v1'})
      const reply=String(task.value)+' '+examples[j]
      past.rows[i].entry=now.rows[i].entry=reply
      assert(syntax(publicOnly(prior),reply),id)
      assert.equal(syntax(publicOnly(task),reply),'')
      assert.equal(evaluate(prior,reply).state,'invalid')
      assert.equal(evaluate(task,reply).state,'correct')
      for(const v of [String(task.value),task.value+' '+task.unit,'',...task.slips?.map(s=>String(s.value))??[]]){
        assert.deepEqual(evaluate(task,v),evaluate(prior,v))
      }
      for(const slip of task.slips??[]){
        const written=slip.value+' '+examples[j]
        assert.deepEqual(evaluate(task,written),evaluate(prior,slip.value+' '+prior.unit))
      }
      touched++
    }
    assert.deepEqual(current,expected,id)
    for(const p of [past,now]){
      assert.equal(resolvePaper(papers,course,form,p.id,p),p===past?a:b)
      assert.equal(resolvePaper(legacy,course,form,p.id,p),p===past?a:undefined)
      assert.throws(()=>resultFor(p,current))
      transfer(paperKey(p.id),p)
      const done=sealedAt(p,p.deadline+1)
      assert.equal(done.finished,p.deadline)
      assert.equal(resolvePaper(legacy,course,form,p.id,done),p===past?a:undefined)
      transfer(handInKey(p.id),done)
      const report=resultFor(done,p===past?older:current)
      assert.equal(report.right,p===past?0:slots.length)
      assert.equal(report.empty,done.rows.length-slots.length)
      assert.equal(report.marks.filter(m=>m.mark.state==='invalid').length,p===past?slots.length:0)
      for(const slot of slots)assert.equal(report.marks[slot-1].row.entry,p.rows[slot-1].entry)
    }
  }
  assert.equal(touched,39)
})

async function numeric(id:string,slot:number){
  const [course,form]=id.split('/')
  const p=beforeRevision(resolvePaper(papers,course,form,null)!)
  const q=(await p.read()).questions[slot-1].task
  assert(q.kind==='number')
  return q
}

test('exact limits and clock grids use the entire decimal coefficient across units',async()=>{
  const gap=await numeric('graphics/final-a',19)
  const timer=await numeric('capstone2/final-a',13)
  for(const input of ['9 micrometers','9 MICROMETRES','0.0009 centimeters','9000 nanometres','9e3 nanometers','9 μm','9 µm']){
    assert.equal(syntax(publicOnly(gap),input),'')
    assert.equal(evaluate(gap,input).state,'correct',input)
  }
  for(const input of ['9.0000000000000000001 micrometers','8999.9999999999999999 nanometers','0.0009000000000000000001 centimeters']){
    assert.equal(syntax(publicOnly(gap),input),'')
    assert.equal(evaluate(gap,input).state,'miss',input)
    assert.equal(convertedReading(gap,input)?.reading,undefined)
  }
  for(const input of ['397 milliseconds','397000 microseconds','397e6 nanoseconds','0.397 seconds']){
    assert.equal(evaluate(timer,input).state,'correct',input)
  }
  for(const input of ['397.000000000000000001 milliseconds','396999.99999999999999999 microseconds']){
    assert(syntax(publicOnly(timer),input))
    assert.equal(evaluate(timer,input).state,'miss',input)
    assert.equal(convertedReading(timer,input)?.reading,undefined)
  }
  for(const input of ['397,000 microseconds','397 micrometers','397 mS','397 m s','397 milliseconds/second','397 milliseconds'.padStart(101)]){
    assert(syntax(publicOnly(timer),input))
    assert.equal(evaluate(timer,input).state,'invalid',input)
  }
})

test('full words preserve dimensions, prefix case, and the meaning of each rate',async()=>{
  const rate=await numeric('calc3/mid-b',10)
  for(const word of ['per second','inverse seconds','reciprocal second','1/s','s⁻¹'])
    assert.equal(evaluate(rate,'−0.020 '+word).state,'correct',word)
  for(const word of ['hertz','cycles per second','radians per second','Hz','events per second','milliseconds'])
    assert.equal(evaluate(rate,'−0.020 '+word).state,'invalid',word)
  const omega=await numeric('controls/final-b',17)
  assert.equal(evaluate(omega,'6 radians per second').state,'correct')
  for(const word of ['cycles per second','hertz','radians','per second','radianpersecond'])
    assert.equal(evaluate(omega,'6 '+word).state,'invalid')
  const voltage=await numeric('measure/mid-b',6)
  for(const word of ['millivolts','mV','MILLIVOLTS'])assert.equal(evaluate(voltage,'-409.5 '+word).state,'correct')
  for(const word of ['MV','mv','milliamperes','millivolts per second'])assert.notEqual(evaluate(voltage,'-409.5 '+word).state,'correct')
  const energy=await numeric('chemistry/final-a',7)
  assert.equal(evaluate(energy,'115.77 millijoules').state,'correct')
  assert.equal(evaluate(energy,'115.77 MJ').state,'miss')
  assert.equal(evaluate(energy,'115.77 mj').state,'invalid')
  const ratio=await numeric('calc3/mid-b',4)
  assert.equal(evaluate(ratio,'−1.4142 micrometres  per millimetre').state,'correct')
  assert.equal(evaluate(ratio,'−1.4142 micrometers').state,'invalid')
  const heat=await numeric('graphics/final-b',17)
  assert.equal(evaluate(heat,'103.33 degrees Celsius').state,'correct')
  assert.equal(evaluate(heat,'103.33 Δ°C').state,'invalid')
})

test('the parser takes complete unit words and never repairs symbols or infers prefixes',async()=>{
  const t=await numeric('capstone2/final-a',13)
  const n=await numeric('chemistry/final-a',20)
  const j=await numeric('chemistry/final-a',7)
  const v=await numeric('measure/mid-b',6)
  const h=await numeric('circuits/final-a',19)
  for(const [field,symbol,word] of [
    [t,'ms','millisecond'],[t,'μs','microseconds'],[t,'ns','nanoseconds'],
    [n,'cm','centimetres'],[n,'μm','micrometers'],[n,'nm','nanometre'],
    [j,'mJ','millijoules'],[v,'mV','millivolt'],[h,'Hz','cycles per second']
  ] as const){
    const literal='-3.000000000000000000000000000000000001e-03'
    const input=literal+' '+word
    assert.equal(wordEntry(field,input),literal+' '+symbol)
    assert.equal(wordEntry(field,literal+' '+symbol),literal+' '+symbol)
    assert.equal(wordEntry({...field,unitWords:undefined},input),input)
    for(const other of [t,n,j,v,h]){
      if(field===other)continue
      assert.equal(wordEntry(other,input),input)
      assert.equal(evaluate(other,input).state,'invalid')
    }
  }
  for(const [q,raw] of [
    [t,'397 mS'],[t,'397000 μS'],[t,'397 miliseconds'],[t,'397 millisecond ticks'],
    [n,n.value+' nM'],[n,n.value+' NM'],[n,n.value+' nano meters'],
    [j,j.value+' mJoule'],[j,j.value+' MJ'],[v,v.value+' MV'],[v,v.value+' mv'],
    [h,'450 cycles/second'],[h,'450 events per second'],[h,'450 rad/s']
  ] as const){
    assert.equal(wordEntry(q,raw),raw)
    assert.notEqual(evaluate(q,raw).state,'correct',raw)
  }
  assert.throws(()=>withWords({...t,unit:'s'}))
  assert.throws(()=>withWords({...n,discrete:{count:['ticks']}}))
  assert.throws(()=>withWords({...j,context:'nonperiodic rate'}))
  assert.throws(()=>withWords(v,'edges-v1'))
})
