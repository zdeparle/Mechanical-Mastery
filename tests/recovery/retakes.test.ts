import assert from 'node:assert/strict'
import test from 'node:test'
import {getItem,grade,scenarioId,setupId,type Item,type Slot} from '../../src/bank'
import {parseArchive} from '../../src/core/records'
import {assemble,canPreferRecheck,familiarAnswer} from '../../src/core/sheets'
import {withPrior,type Attempt} from '../../src/core/study'
import {casebook,direct,recheckPlan,relation} from '../../src/recovery'
import {authoredRule,decisionFor,matchingRule,sameError} from '../../src/recovery/decisions'
import {connection} from '../../src/recovery/connections'
import {taskTitle} from '../../src/recovery/steps'
import {answer,at,record} from './examples'

const branches=[
  ['06-03','test2','exit','design','crossbar'],
  ['09-01','test1','debug','multi','sampling'],
  ['09-02','test2','debug','sketch','bellows'],
  ['09-03','test2','exit','vector','mixer'],
] as const
async function pool(skill:string,slot:Slot){
  const items:Item[]=[]
  for(const form of ['A','B'] as const)for(let seed=0;seed<20;seed++)
    items.push(await getItem(skill,slot,seed,form))
  return items
}
const position=(q:Item,i:number)=>JSON.stringify([setupId(q),q.kind,q.errors[i].pattern,i])
const one=async(a:Attempt)=>{
  const check=await recheckPlan(casebook(record([a])),[a])
  assert.ok(check)
  const sheet=await assemble(check.plan,[a],'repair',at(1))
  return {check,item:sheet.questions[0].item}
}

test('both opening forms can reach later practice setups for all 23 previously uncovered chapter error positions',async t=>{
  let deliveries=0,pairs=0,skipped=0
  const positions=new Set<string>(),first=new Set<string>()
  for(const [skill,slot,practice,kind,word] of branches){
    const source=await pool(skill,slot)
    const ordinary=await pool(skill,practice)
    const candidates=ordinary.filter(q=>q.setup==='alternate')
    assert.equal(candidates.length,16)
    for(const original of source)for(const [i,entry] of original.errors.entries()){
      const a=answer(original,0,{error:i})
      positions.add(position(original,i))
      if(original.seed===0&&i===0)first.add(original.id+'-'+original.form)
      assert.equal(a.grade.pattern,entry.pattern)
      const {check,item}=await one(a)
      assert.equal(check.picks[0].relation,'step')
      assert.equal(check.picks[0].novelty,'setup')
      assert.ok(check.picks[0].why.includes(connection(original,item)!))
      assert.ok(check.picks[0].label.includes(word))
      assert.equal(check.picks[0].label,taskTitle(item))
      assert.equal(check.picks[0].seconds,item.seconds)
      assert.equal(check.plan.kind,'repair')
      assert.equal(check.plan.timed,false)
      assert.equal(check.plan.items[0].recheck?.seed,item.seed)
      assert.equal(check.plan.items[0].recheck?.form,item.form)
      assert.doesNotMatch(JSON.stringify(check),/"(answer|key|solution|hints|stem|errors|figure)"\s*:/)
      assert.equal(item.setup,'alternate')
      assert.equal(item.kind,kind)
      assert.equal(item.slot,practice)
      assert.equal(item.application,true)
      assert.equal(relation(a,item),'step')
      assert.ok(canPreferRecheck(item,[a]))
      assert.notEqual(original.id,item.id)
      assert.notEqual(original.stem,item.stem)
      assert.notEqual(original.solution,item.solution)
      assert.ok(!direct(relation(a,ordinary[0])))
      const solved=answer(item,1,{activity:'repair'})
      assert.equal(casebook(record([a,solved]))[0].status,'checked')
      for(const assisted of [{hints:1},{try:2},{confidence:'guess' as const},{prior:'question' as const}]){
        assert.equal(casebook(record([a,{...solved,...assisted}]))[0].status,'open')
      }
      for(const candidate of candidates){
        const rule=matchingRule(a,candidate)
        if(!candidate.errors.some(e=>e.pattern===entry.pattern)){
          // Selecting invariant readings and selecting totals require the
          // opposite choices. Only one can elicit this particular error.
          assert.equal(skill,'09-01')
          assert.equal(rule,undefined)
          assert.ok(!direct(relation(a,candidate)))
          skipped++
          continue
        }
        assert.ok(rule)
        const mistake=answer(candidate,1,{answer:rule.answer})
        assert.ok(sameError(a,mistake))
        assert.equal(mistake.grade.feedback,rule.clue)
        assert.deepEqual(decisionFor(original,authoredRule(a)),decisionFor(candidate,rule))
        assert.equal(relation(a,candidate),'step')
        for(const other of candidate.errors)if(other!==rule)
          assert.ok(!sameError(a,answer(candidate,1,{answer:other.answer})))
        pairs++
      }
      deliveries++
    }
  }
  assert.equal(deliveries,370)
  assert.equal(first.size,8)
  assert.equal(positions.size,23)
  assert.equal(pairs,5200)
  assert.equal(skipped,720)
  t.diagnostic(deliveries+' actual deliveries, '+pairs+' reachable error pairs and '+skipped+' opposite selection cases')
})

test('all thirteen new practice error positions themselves have another independent problem',async()=>{
  const positions=new Set<string>(),forms=new Set<string>()
  let issued=0
  for(const [skill,,slot] of branches){
    for(const original of (await pool(skill,slot)).filter(q=>q.setup==='alternate')){
      for(const [i] of original.errors.entries()){
        positions.add(position(original,i))
        forms.add(original.id+'-'+original.form)
        const a=answer(original,0,{error:i})
        const {check,item}=await one(a)
        assert.equal(item.id,original.id)
        assert.equal(check.picks[0].relation,'task')
        assert.equal(check.picks[0].novelty,'variant')
        assert.equal(setupId(item),setupId(original))
        assert.notEqual(scenarioId(item),scenarioId(original))
        assert.ok(!familiarAnswer(item,[a]))
        assert.ok(canPreferRecheck(item,[a]))
        assert.equal(casebook(record([a,answer(item,1)]))[0].status,'checked')
        issued++
      }
    }
  }
  assert.equal(issued,160)
  assert.equal(positions.size,13)
  assert.equal(forms.size,8)
})

test('one shared form still serves different decisions and rejects a reveal that arrived after preview',async()=>{
  for(const form of ['A','B'] as const){
    const rows=await Promise.all(branches.slice(1).map(async([skill,slot],i)=>
      answer(await getItem(skill,slot,0,form),i,{error:0})))
    const check=await recheckPlan(casebook(record(rows)),rows)
    assert.ok(check)
    const sheet=await assemble(check.plan,rows,'set',at(4))
    assert.equal(sheet.questions.length,3)
    for(const {item} of sheet.questions){
      const a=rows.find(r=>r.item.skill===item.skill)!
      assert.equal(relation(a,item),'step')
      assert.equal(item.form,sheet.form)
      assert.equal(item.setup,'alternate')
    }
    const known=sheet.questions[0].item
    const advanced=[...rows,answer(known,12,{reveal:true})]
    assert.equal(canPreferRecheck(known,advanced),false)
    const latest=await assemble(check.plan,advanced,'after-update',at(4))
    const next=latest.questions[0].item
    assert.notEqual(scenarioId(next),scenarioId(known))
    assert.ok(!familiarAnswer(next,advanced))
    assert.equal(next.slot,known.slot)
  }
})

test('v1 and v2 archives preserve the original calculation when the same seed now calls for a different response',async()=>{
  const keys=['20','83','199.5','145.967']
  for(const [i,[skill,,slot]] of branches.entries()){
    const original=(await pool(skill,slot)).find(q=>q.setup==='primary'&&q.key===keys[i])!
    assert.ok(original)
    const old:Partial<Item>={...original,version:1,seed:2}
    delete old.setup
    delete old.purpose
    delete old.difficulty
    const past=answer(old as Item,0)
    const primary=answer(original,1)
    const replacement=await getItem(skill,slot,2)
    assert.notEqual(replacement.kind,old.kind)
    assert.equal(replacement.version,2)
    assert.equal(replacement.id,old.id)
    assert.notEqual(setupId(replacement),setupId(old as Item))
    const later=answer(replacement,2)
    for(const schema of [1,2]){
      const entries=[past,later].map(a=>({key:'answer:'+a.id,rev:a.id,at:a.at,value:a}))
      const saved=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries})).map(e=>e.value as Attempt)
      assert.deepEqual(saved,[past,later])
      const [first,other]=saved
      assert.ok(grade(first.item,first.answer).correct)
      assert.ok(grade(other.item,other.answer).correct)
      assert.equal(withPrior(primary,[first]).prior,'question')
      assert.equal(withPrior(other,[first]).prior,undefined)
      const e=record([first,primary,other])[skill]
      assert.deepEqual(e.eligible.map(a=>a.id),[first.id,other.id])
      assert.equal(e.independent,undefined,'new setup still belongs to one family')
      const second=answer(await getItem(skill,'apply'),.5)
      assert.equal(record([first,second,{...other,at:at(8),day:first.day+8,session:second.session}])[skill].retained,undefined)
      assert.equal(record([first,second,{...other,at:at(8),day:first.day+8}])[skill].retained,at(8))
    }
  }
})

test('a label change on either end, the wrong physical quantity and the old rail without a seat limit fail conservatively',async()=>{
  const original=await getItem('09-01','test1')
  const target=await getItem('09-01','debug',2)
  const a=answer(original,0,{error:0})
  const rule=matchingRule(a,target)!
  assert.ok(target.kind==='multi'&&original.kind==='multi')
  assert.ok(Array.isArray(rule.answer)&&Array.isArray(a.answer))
  const first=a.answer[0],second=rule.answer[0]
  original.choices.find(c=>c.id===first)!.label='An older quantity'
  target.choices.find(c=>c.id===second)!.label='An older quantity'
  assert.ok(!direct(relation(answer(original,0,{error:0}),target)))
  const rail=await getItem('06-03','test2')
  assert.ok(rail.kind==='design')
  const legacy={...rail,version:1,params:[400,100,1,.5,25]}
  const thinner=await getItem('06-03','exit',2)
  assert.ok(direct(relation(answer(legacy,0,{error:'stress-sag'}),thinner)))
  assert.ok(!matchingRule(answer(rail,0,{error:'constraint'}),legacy))
  const mixed=await getItem('09-03','exit',2)
  const expansion=await getItem('09-03','exit')
  assert.equal(relation(answer(expansion,0,{error:'sign'}),mixed),'related')
  const heated=await getItem('09-02','debug')
  assert.equal(connection(await getItem('09-02','diagnostic'),await getItem('09-02','debug',2)),undefined)
  assert.match(connection(await getItem('09-02','diagnostic'),heated)!,/heated bottle/)
})
