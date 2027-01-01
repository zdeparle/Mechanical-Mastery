import test from 'node:test'
import assert from 'node:assert/strict'
import {getItem,scenarioId,setupId,setupIds,type Form,type Item,type Slot} from '../../src/bank'
import {reviews} from '../../src/bank/checks/reviews'
import {sameResponse} from '../../src/core/exposure'
import {assemble,canPreferRecheck,freshItem,type Plan} from '../../src/core/sheets'
import {withPrior,type Attempt} from '../../src/core/study'
import {casebook,direct,recheckPlan,recheckSlots,relation} from '../../src/recovery'
import {previousWorkshop} from '../bank/previous-workshop'
import {answer,at,record} from './examples'

const forms=['A','B'] as const

// Start with an opened solution or a hint on every earlier setup of
// this family. Those cases remain visible in the earlier course record.
async function preceding(id:string,form:Form) {
  const skill=id.slice(0,5),slot=id.slice(6) as Slot
  assert.ok(recheckSlots.some(x=>x===slot))
  const next=id+':'+reviews[id][0]
  const seen=new Map<string,Item>()
  for(let seed=0;seed<20;seed++){
    const q=await getItem(skill,slot,seed,form)
    if(setupId(q)!==next&&!seen.has(setupId(q)))seen.set(setupId(q),q)
  }
  assert.deepEqual(new Set([...seen.keys(),next]),new Set(setupIds(skill,slot)))
  const history=[...seen.values()].map((q,i)=>answer(q,0,i?{hints:1}:{reveal:true}))
  return {skill,slot,next,history}
}

test('ordinary delivery actually selects the unseen setup after an earlier solution, at every shifted start',async t=>{
  let searches=0,sheets=0
  for(const id of Object.keys(reviews))for(const form of forms){
    const {skill,slot,next,history}=await preceding(id,form)
    const encountered=new Set<string>()
    for(let start=0;start<60;start++){
      const candidate=await freshItem({skill,slot,form},history,start)
      assert.equal(setupId(candidate),next,id+' '+form+' '+start)
      assert.equal(candidate.form,form)
      assert.ok(candidate.seed>=start&&candidate.seed<start+20)
      assert.ok(canPreferRecheck(candidate,history))
      encountered.add(scenarioId(candidate))
      searches++
    }
    assert.equal(encountered.size,2,id)
    // The sheet derives the starting seed from distinct issuances on
    // the chosen form. Include another try on a previous question.
    for(const count of [3,11,20]){
      const prior=Array.from({length:count},(_,i)=>answer(history[i%history.length].item,0,{hints:1}))
      prior.push(answer(history[0].item,.5,{question:prior[0].question,tries:2,hints:1}))
      const plan:Plan={kind:'repair',form,title:'One calculation',minutes:2,timed:false,items:[{skill,slot}]}
      const q=(await assemble(plan,prior,'s'+count,at(1))).questions[0].item
      assert.equal(setupId(q),next)
      assert.equal(q.seed,(await freshItem({skill,slot,form},prior,count)).seed)
      const success=withPrior(answer(q,1,{activity:'repair'}),prior)
      assert.equal(success.prior,undefined)
      const e=record([...prior,success])[skill]
      assert.equal(e.eligible.length,1)
      assert.equal(e.independent,undefined)
      sheets++
    }
  }
  t.diagnostic(searches+' shifted starts and '+sheets+' assembled sheets with previous help')
})

async function sourceFor(target:Item):Promise<Attempt> {
  const origin=reviews[target.id][1]
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const q=await getItem(target.skill,origin,seed,form)
    for(const [error] of q.errors.entries()){
      const miss=answer(q,1,{error})
      if(relation(miss,target)==='step')return miss
    }
  }
  // A printed paper may be older than its original practice check.
  for(const {q} of previousWorkshop)if(q.skill===target.skill&&q.slot===origin){
    for(const [error] of q.errors.entries()){
      const miss=answer(q,1,{error})
      if(relation(miss,target)==='step')return miss
    }
  }
  throw Error('Missing source for '+target.id)
}

test('a later exposure arriving between notebook preview and issue cannot deliver the hidden answer for credit',async t=>{
  let stale=0,exhausted=0
  for(const id of Object.keys(reviews)){
    const {skill,slot,next,history}=await preceding(id,'A')
    const pair=await Promise.all(forms.map(form=>getItem(skill,slot,6,form)))
    const miss=await sourceFor(pair[0])
    const previous=[...history,miss]
    const selected=await recheckPlan(casebook(record(previous)),previous)
    assert.ok(selected)
    assert.equal(selected.picks[0].relation,'step')
    assert.equal(selected.picks[0].novelty,'setup')
    const issued=(await assemble(selected.plan,previous,'first',at(2))).questions[0].item
    assert.equal(setupId(issued),next)
    const other=pair.find(q=>scenarioId(q)!==scenarioId(issued))
    assert.ok(other)
    for(const event of [answer(issued,1.1,{hints:1}),answer(issued,12,{reveal:true})]){
      const synced=[...previous,event]
      assert.ok(!canPreferRecheck(issued,synced))
      assert.ok(!canPreferRecheck(other,synced))
      const delivered=(await assemble(selected.plan,synced,'stale',at(2))).questions[0].item
      assert.notEqual(scenarioId(delivered),scenarioId(issued))
      assert.ok(!sameResponse(issued,delivered))
      assert.ok(recheckSlots.some(x=>x===delivered.slot))
      const copied=withPrior(answer(issued,2,{activity:'repair'}),synced)
      assert.equal(copied.prior,'question')
      assert.equal(casebook(record([...synced,copied])).find(e=>e.a.id===miss.id)?.status,'open')
      stale++
    }
    // When both targeted responses have been opened, a related fresh
    // calculation is still useful. It cannot resolve the original miss.
    const used=[...previous,...pair.map(q=>answer(q,1.5,{reveal:true}))]
    const check=await recheckPlan(casebook(record(used)),used)
    assert.ok(check)
    const [pick]=check.picks
    assert.equal(pick.exposure,undefined)
    assert.ok(!direct(pick.relation),id)
    const later=(await assemble(check.plan,used,'related',at(2))).questions[0].item
    assert.ok(recheckSlots.some(x=>x===later.slot))
    assert.equal(later.skill,skill)
    assert.notEqual(setupId(later),next)
    assert.equal(relation(miss,later),pick.relation)
    const solved=withPrior(answer(later,2,{activity:'repair'}),used)
    assert.equal(casebook(record([...used,solved])).find(e=>e.a.id===miss.id)?.status,'open')
    exhausted++
  }
  t.diagnostic(stale+' late hint or solution updates and '+exhausted+' exhausted direct pairs')
})
