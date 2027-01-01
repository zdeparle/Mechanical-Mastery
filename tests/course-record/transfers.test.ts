import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {dayAt,DAY} from '../../src/core/study'
import {handInRecord} from '../../src/core/records'
import {methods} from '../../src/degree/advising/transfer/catalog'
import {field,level,progress,practicePath} from '../../src/degree/advising/transfer/record'
import {topics} from '../../src/degree/recall/queue'
import {planReply} from '../../src/degree/recall/record'
import {printedResult,evaluate} from '../../src/degree/mark'
import {Learner,reply,now} from './recovery'
import {exact} from './goal'

test('every fresh application has an immutable issue, an independent numerical check, convertible units and worked feedback',async()=>{
  const claimed=new Set(topics.flatMap(t=>[t.edition,...t.prior??[]]))
  const reference=[
    [-1/16,(.04*.005*720)-(.04**2*20),2*(5*Math.sqrt(3)-12*Math.cos(Math.PI/6)),.5],
    [Math.sqrt(10**2-2*10*1.8),Math.sqrt(2*9.8*4.9)-2,Math.sqrt(10*(Math.hypot(3,1.6)+1.6)),Math.sqrt(2*10*1.6+(10*.4/2)**2)],
    [-2*2e-7*(9000/.3)/.2*1000,(.04/2)*.25/1.5e-7*.15,2*(6000/.2)/.4*(4.5e-7-4e-7)*1000,16*1.4/(2*.4)],
    [.1*1.8*Math.PI*(1/.03-1/.09),(2.5*Math.PI)/(.1*2*Math.PI/3*(1/.04-1/.1)),.1*2.4*Math.PI*(1/.04+1/.12),1000/(1/.04-3*Math.PI/(.1*4*Math.PI/2))]
  ]
  const equivalents=[
    ['-0.0625','112 mW',String(-2*Math.sqrt(3)/1000)+' m/s','0.5'],
    ['28.8 km/h','7800 mm/s',String(3.6*Math.sqrt(50))+' km/h','360 m/min'],
    ['-0.06 m','5 kV/m','0.75 cm','0.028 m'],
    [String(4*Math.PI*1e-6)+' T','2500 mA',String(8*Math.PI/1000)+' mT','10 cm']
  ]
  const prompts=new Set<string>()
  for(const [n,m] of methods.entries()){
    const sheet=await m.read()
    assert.equal(sheet.length,m.editions.length)
    for(const [i,{task,drawing}] of sheet.entries()){
      const id=m.editions[i]
      assert.equal(createHash('sha256').update(JSON.stringify(task)).digest('hex').slice(0,12),id,'Preserve issued checks if the exercise changes')
      assert(!claimed.has(id)&&!prompts.has(task.prompt))
      claimed.add(id);prompts.add(task.prompt)
      for(const p of ['opened','hint','answer','draft'] as const)assert.equal(handInRecord(field(m,id,p)),p!=='draft')
      assert.equal(practicePath(m,id,'03'),'/courses/'+m.course+'?view=plan&week=3&practice='+id)
      assert(task.kind==='number'&&task.solution.length>=2&&task.slips?.length)
      assert(Math.abs(task.value-reference[n][i])<1e-10)
      for(const answer of [printedResult(task),equivalents[n][i]])assert.equal(evaluate(task,answer).state,'correct',answer)
      for(const slip of task.slips){
        const result=evaluate(task,String(slip.value))
        assert.equal(result.state,'miss')
        assert.equal(result.note,slip.feedback)
      }
      if(m.course.startsWith('physics'))assert(drawing&&drawing.description.length>=60)
    }
  }
  assert.equal(prompts.size,16)
})

const start=now-DAY,trigger={from:start,due:dayAt(start,0)}
async function trail(){
  const db=new Learner()
  const method=methods[1]
  const items=await method.read()
  const read=(t=now)=>progress(db,method,items,dayAt(t,0),trigger)
  const key=(i:number,type:'opened'|'answer'|'hint'|'draft')=>field(method,method.editions[i],type)
  const first=(i:number,at:number,from=read().next!.from,offset=0)=>{
    db.put(key(i,'opened'),{from,due:read().next!.due,offset},at)
  }
  const submit=(i:number,at:number,patch:Partial<ReturnType<typeof reply>>={},offset=0)=>{
    const {task}=items[i]
    db.put(key(i,'answer'),planReply(task,reply(exact(task),patch),offset),at)
  }
  return {db,key,read,first,submit}
}

test('first opening, not the time of submission or the local date, governs delayed evidence',async()=>{
  for(const delay of [7*DAY-1,7*DAY]){
    const {read,first,submit}=await trail()
    assert(read().reviewDue)
    first(0,now);submit(0,now+1000)
    assert.equal(read().fresh,1)
    assert.equal(read().next?.due,dayAt(now,0)+1)
    const independent=now+DAY+1000
    first(1,now+DAY);submit(1,independent)
    assert.equal(level(read()),'Independent')
    assert.equal(read().next?.due,dayAt(independent,0)+7)
    first(2,independent+delay,independent,-840)
    submit(2,independent+10*DAY)
    const result=read(independent+10*DAY)
    assert.equal(level(result),delay<7*DAY?'Independent':'Retained')
    assert.equal(result.independentAt,independent)
    assert.equal(result.fresh,3)
    assert.equal(result.next?.index,3)
    assert.deepEqual(read(independent+10*DAY),result,'returning to the page cannot manufacture another attempt')
    first(3,independent+11*DAY);submit(3,independent+11*DAY+500,{entry:'0'})
    assert.equal(level(read()),level(result))
    assert(read().reviewDue,'a later miss leaves a review flag without rewriting earlier evidence')
  }
})

test('uncertainty, skips, advance help, incomplete restores and inconsistent clocks cannot establish independence',async()=>{
  for(const reason of ['skip','unsure','helped','earlier hint','simultaneous hint','later hint','reversed','already seen','late opening']){
    const {read,first,submit,key,db}=await trail()
    const t=now+300
    const patch=reason==='skip'?{entry:'',skipped:true,confidence:'' as const}:reason==='unsure'?{confidence:'unsure' as const}:{helped:reason==='helped'}
    if(reason!=='late opening')first(0,reason==='already seen'?start-1:now)
    submit(0,reason==='reversed'?now-1:t,patch)
    if(reason==='late opening'){
      assert(read().next?.blocked&&!read().latest)
      first(0,now)
    }
    if(reason.endsWith('hint'))db.put(key(0,'hint'),true,t+(reason==='earlier hint'?-1:reason==='later hint'?1:0))
    const yes=reason==='later hint'||reason==='late opening'
    assert.equal(read().fresh,yes?1:0,reason)
    assert.equal(read().next?.due,dayAt(t,0)+1)
    first(1,now+DAY)
    submit(1,now+DAY+500)
    assert.equal(level(read()),yes?'Independent':'In progress',reason)
  }
})

test('a later tab cannot supply a missing opening or an earlier start for a fresh check',async()=>{
  const {read,first,submit,key,db}=await trail()
  first(0,now)
  submit(0,now+100)
  first(1,now+200,now+50)
  submit(1,now+300)
  assert.equal(read().fresh,1)
  db.put(key(2,'draft'),{entry:'1',confidence:''},now+310)
  first(2,now+350)
  submit(2,now+400)
  assert.equal(read().fresh,1)
  assert.equal(read().latest?.state,'correct')
  assert.equal(read().latest?.verified,false)
})
