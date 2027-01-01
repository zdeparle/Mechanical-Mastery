import test from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,scenarioId,setupId,type Form,type Item,type Slot} from '../../src/bank'
import {assemble,canPreferRecheck} from '../../src/core/sheets'
import {casebook,direct,relation,recheckPlan,recheckSlots} from '../../src/recovery'
import {authoredRule,decisionFor,matchingRule,sameError} from '../../src/recovery/decisions'
import {earlierItem} from '../bank/previous-workshop'
import {answer,at,record} from './examples'

type Branch=Slot|`${Slot}*`
type Probe=[branch:Branch,index:number,tag:string]
type Pair=[skill:string,source:Probe,destination:Probe]

const forms=['A','B'] as const
const branch=(m:Item)=>m.slot+(setupId(m).endsWith(':alternate')?'*':setupId(m).endsWith(':workshop')?'+':'')
const available=new Map<string,Item[]>()
async function pool(skill:string,code:Branch) {
  const key=skill+'/'+code
  if(!available.has(key)){
    const slot=code.replace('*','') as Slot
    const items:Item[]=[]
    for(const form of forms)for(let seed=0;seed<20;seed++){
      const item=await getItem(skill,slot,seed,form)
      if(branch(item)===code)items.push(item)
    }
    assert.ok(items.length,key)
    available.set(key,items)
  }
  return available.get(key)!
}
const pick=async(skill:string,code:Branch)=>(await pool(skill,code))[0]

const separate:[string,Branch,Branch,string][]=[
  ['02-01','test2','exit*','sign'],
  ['02-02','test1','transfer','initial-condition'],
  ['02-04','debug','mixed*','constraint'],
  ['02-04','test2','mixed*','constraint'],
  ['03-04','exam','debug','boundary'],
  ['07-01','diagnostic','concept','path'],
  ['07-01','concept','debug','radius'],
  ['07-01','exam','debug','radius'],
  ['08-03','diagnostic','debug','preload'],
  ['10-03','exam','debug','work'],
  ['12-03','exam','exit','tool-access']
]

test('all 21 previously overbroad comparisons leave the actual earlier step open',async()=>{
  let n=0
  for(const [skill,source,target,pattern] of separate){
    // The original pressure slope and a local position projection
    // share a tag but require different initial conditions.
    const candidate=skill==='02-02'?earlierItem('02-02-transfer'):await pick(skill,target)
    const later=answer(candidate,1,{activity:'repair'})
    const different=answer(candidate,1,{error:pattern})
    for(const m of (await pool(skill,source)).filter(row=>row.seed===0)){
      const first=answer(m,0,{error:0})
      assert.equal(first.grade.pattern,pattern)
      assert.equal(different.grade.pattern,pattern)
      assert.ok(matchingRule(first,m),'the original problem still tests this step')
      assert.ok(!direct(relation(first,candidate)))
      assert.ok(!direct(relation(different,m)))
      assert.ok(!sameError(first,different))
      const open=casebook(record([first,later]))[0]
      assert.equal(open.status,'open',m.id)
      assert.equal(open.success,undefined)
      assert.equal(open.related?.id,later.id)
      const other=casebook(record([first,different]))
      assert.ok(other.every(e=>!e.repeated))
      assert.notEqual(other[0].step,other[1].step)
      const plan=await recheckPlan(casebook(record([first])),[first])
      assert.ok(plan)
      const next=(await assemble(plan.plan,[first],'check',at(1))).questions[0].item
      if(direct(plan.picks[0].relation)){
        assert.notEqual(branch(next),target)
        const check=casebook(record([first,answer(next,1,{activity:'repair'})]))[0]
        assert.equal(check.status,'checked')
      }
      n++
    }
  }
  assert.equal(n,21)
})

test('the revised queue can still reach a stronger direct task when the comparison merits it',async()=>{
  for(const [skill,source,target] of [
    ['02-04','debug','debug'],
    ['03-04','exam','transfer'],
    ['07-01','concept','concept*'],
    ['08-03','diagnostic','apply']
  ] as const){
    const a=answer(await pick(skill,source),0,{error:0})
    const queue=await recheckPlan(casebook(record([a])),[a])
    assert.ok(queue)
    assert.ok(direct(queue.picks[0].relation))
    const b=(await assemble(queue.plan,[a],'next',at(1))).questions[0].item
    assert.equal(branch(b),target)
    assert.ok(canPreferRecheck(b,[a]))
  }
})

const reviewed:Pair[]=[
  ['02-01',['exit',0,'weighting'],['exit*',0,'slope']],
  ['03-01',['debug*',0,'force-motion'],['apply',2,'state-force']],
  ['07-03',['diagnostic*',0,'half-period'],['debug',1,'half-cycle']],
  ['08-01',['diagnostic*',0,'direction'],['apply',1,'sign']],
  ['08-01',['diagnostic*',0,'direction'],['transfer*',0,'sign']],
  ['08-01',['concept',0,'power-speed'],['concept*',0,'loss-speed']],
  ['08-01',['concept*',0,'loss-speed'],['concept',0,'power-speed']],
  ['09-01',['concept',0,'path'],['concept*',0,'state-path']],
  ['09-01',['concept*',0,'state-path'],['concept',0,'path']],
  ['09-01',['concept',1,'path'],['concept*',1,'state-path']],
  ['09-01',['concept*',1,'state-path'],['concept',1,'path']],
  ['11-01',['test2',0,'budget'],['transfer*',0,'series']],
  ['12-04',['debug',0,'bias'],['debug*',0,'offset']],
  ['12-04',['debug*',0,'offset'],['debug',0,'bias']]
]
function routed(m:Item,index:number,signal:string) {
  const wrong=answer(m,0,{error:index})
  assert.ok(['incorrect','partial'].includes(wrong.grade.status))
  assert.equal(wrong.grade.pattern,signal)
  assert.equal(wrong.grade.feedback,m.errors[index].clue)
  return wrong
}

test('different labels identify a precise shared decision in 12 more baseline cases on both forms',async t=>{
  const seedZero=new Set<string>(),position=new Set<string>()
  const distinct=new Set<string>(),formPairs=new Set<string>()
  let comparisons=0
  for(const [skill,[source,i,signal],[target,j,marker]] of reviewed){
    const from=await pool(skill,source),to=await pool(skill,target)
    const key=skill+' '+source+' → '+target
    assert.deepEqual(new Set(from.map(m=>m.form)),new Set<Form>(forms))
    assert.deepEqual(new Set(to.map(m=>m.form)),new Set<Form>(forms))
    for(const m of from){
      const miss=routed(m,i,signal)
      if(m.seed===0&&i===0)seedZero.add(m.id+m.form)
      position.add([setupId(m),m.kind,signal,i].join('/'))
      const sourceRule=authoredRule(miss)
      assert.ok(sourceRule)
      for(const next of to){
        const other=routed(next,j,marker)
        assert.notEqual(setupId(m),setupId(next))
        assert.ok(canPreferRecheck(next,[miss]))
        assert.ok(recheckSlots.some(s=>next.slot===s))
        assert.ok(direct(relation(miss,next)),key)
        assert.ok(sameError(miss,other),key)
        assert.equal(matchingRule(miss,next),next.errors[j])
        assert.deepEqual(decisionFor(m,sourceRule),decisionFor(next,next.errors[j]))
        const success=answer(next,1,{activity:'repair'})
        const entry=casebook(record([miss,success]))[0]
        assert.equal(entry.status,'checked',key)
        const pair=JSON.stringify([scenarioId(m),i,scenarioId(next),j])
        distinct.add(pair)
        formPairs.add(m.form+next.form+pair)
        comparisons++
      }
      const selected=await recheckPlan(casebook(record([miss])),[miss])
      assert.ok(selected)
      const delivered=(await assemble(selected.plan,[miss],'check',at(1))).questions[0].item
      assert.ok(direct(selected.picks[0].relation),key)
      const allowed=reviewed.filter(([id,[from,n]])=>id===skill&&from===source&&n===i).map(p=>p[2][0])
      assert.ok(allowed.some(code=>code===branch(delivered)),key+' actually assigned '+branch(delivered))
    }
  }
  assert.equal(seedZero.size,12)
  assert.equal(position.size,14)
  // New practice setups replace some repeated deliveries. Both forms
  // and all earlier conditions must remain reachable on their old setup.
  assert.equal(distinct.size,109)
  assert.equal(formPairs.size,344)
  assert.equal(comparisons,6094)
  t.diagnostic(comparisons+' pairs across all 20 seeds, both forms and each reviewed error position')
})

test('the selected choice matters, copied labels fail conservatively, and a harder ratio is a one-way check',async()=>{
  const a=await pick('02-01','exit'),b=await pick('02-01','exit*')
  const longest=answer(a,0,{error:0}),otherLeg=answer(a,0,{error:1})
  assert.equal(longest.grade.pattern,otherLeg.grade.pattern)
  assert.equal(relation(longest,b),'task')
  assert.equal(relation(otherLeg,b),'related')
  const unknown=structuredClone(longest)
  assert.ok(unknown.item.kind==='single')
  unknown.item.choices.find(c=>c.id===unknown.answer)!.label='An unverified interval'
  assert.equal(relation(unknown,b),'related')
  const unmatched=structuredClone(longest)
  unmatched.grade.feedback='Some other feedback'
  assert.equal(relation(unmatched,b),'related')
  const unreachable=structuredClone(b)
  unreachable.errors[0].answer=unreachable.key
  assert.equal(grade(unreachable,unreachable.errors[0].answer).correct,true)
  assert.equal(relation(longest,unreachable),'related')
  const c=await pick('07-01','concept'),d=await pick('07-01','concept*')
  assert.equal(relation(answer(c,0,{error:0}),d),'task')
  assert.equal(relation(answer(c,0,{error:1}),d),'related')
  assert.equal(relation(answer(d,0,{error:0}),c),'related')
  const assembly=await pick('08-01','debug')
  assert.ok(!direct(relation(answer(await pick('08-01','diagnostic*'),0,{error:0}),assembly)))
})

test('a different transfer, a different force error or help cannot be called a repeat or a successful check',async()=>{
  const first=await pick('09-01','concept'),next=await pick('09-01','concept*')
  const heat=answer(first,0,{error:0}),work=answer(first,0,{error:1})
  assert.ok(sameError(heat,answer(next,1,{error:0})))
  assert.ok(sameError(work,answer(next,1,{error:1})))
  assert.ok(!sameError(heat,answer(next,1,{error:1})))
  assert.ok(!sameError(work,answer(next,1,{error:0})))
  const moving=answer(await pick('03-01','debug*'),0,{error:0})
  const diagram=await pick('03-01','apply')
  const same=answer(diagram,1,{error:2}),other=answer(diagram,1,{error:0})
  assert.equal(casebook(record([moving,same]))[1].repeated?.id,same.id)
  assert.equal(casebook(record([moving,other]))[1].repeated,undefined)
  const solved=answer(diagram,1)
  for(const help of [{confidence:'guess' as const},{hints:1},{try:2},{reveal:true}]){
    assert.equal(casebook(record([moving,{...solved,...help}]))[0].status,'open')
  }
  const reverse=await getItem('03-01','apply',0,'B')
  const setback=answer(reverse,2,{error:2})
  const unrelated=answer(reverse,2,{error:1})
  assert.equal(casebook(record([moving,solved,setback]))[1].status,'regressed')
  assert.equal(casebook(record([moving,solved,unrelated]))[1].status,'checked')
  assert.ok(!direct(relation(same,moving.item)),'recognition cannot replace construction')
})
