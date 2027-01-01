import test from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,scenarioId,setupId,slots,type Item,type Slot} from '../../src/bank'
import {skills} from '../../src/course/catalog'
import {assemble,canPreferRecheck,duplicates} from '../../src/core/sheets'
import {exposed,type Attempt} from '../../src/core/study'
import {parseArchive,transferable} from '../../src/core/records'
import {casebook,direct,recheckOrigin,recheckPlan,recheckSlots,relation,shortlist,
  stepFor,taskTitle,type Entry,type Recheck} from '../../src/recovery'
import {authoredRule,decisionFor,matchingRule} from '../../src/recovery/decisions'
import {followups} from '../../src/bank/checks'
import {reviews} from '../../src/bank/checks/reviews'
import {comparison,connection} from '../../src/recovery/connections'
import {answer,at,record} from './examples'

const forms=['A','B'] as const
const reserved=new Set<Slot>(['test1','test2','exam','diagnostic'])
const prepare=(rows:Attempt[],limit=3)=>recheckPlan(casebook(record(rows)),rows,limit)

/** Independent preview check against the actual sheet factory. A public plan
 * has no original prompt, key, hints, selector positions or worked solution. */
async function verify(check:Recheck,entries:Entry[],history:Attempt[]) {
  const {plan,picks}=check
  assert.equal(plan.kind,'repair')
  assert.equal(plan.timed,false)
  assert.equal(plan.returnTo,'/mistakes')
  assert.equal(plan.items.length,picks.length)
  assert.ok(picks.length<=3&&picks.length>0)
  assert.equal(new Set(picks.map(p=>p.skill)).size,picks.length)
  assert.ok(plan.items.every(p=>!reserved.has(p.slot)))
  assert.doesNotMatch(JSON.stringify(check),/"(answer|key|solution|hints|stem|errors|figure)"\s*:/)
  const sheet=await assemble(plan,history,'recheck-1',at(11))
  assert.equal(sheet.deadline,0)
  assert.equal(sheet.questions.length,picks.length)
  assert.equal(check.seconds,sheet.questions.reduce((n,q)=>n+q.item.seconds,0))
  assert.equal(plan.minutes,Math.ceil(check.seconds/60))
  for (const [i,{item}] of sheet.questions.entries()) {
    const pick=picks[i],original=entries.find(e=>e.a.id===pick.entry)!
    assert.equal(item.skill,pick.skill)
    assert.equal(item.slot,pick.slot)
    assert.equal(taskTitle(item),pick.label)
    assert.equal(pick.seconds,item.seconds)
    assert.equal(pick.relation,relation(original.a,item))
    const same=history.filter(r=>exposed(r)&&r.item.id===item.id)
    if (duplicates(item,same))assert.equal(pick.novelty,'repeat')
    else if (same.some(r=>setupId(r.item)===setupId(item)))assert.equal(pick.novelty,'variant')
    else assert.equal(pick.novelty,'setup')
    assert.ok(pick.why.length>35)
  }
  return sheet
}

test('a fresh setup or question is available after the first error in every family on each form',async t=>{
  const visited=new Set<string>(),chosen=new Set<string>()
  let deliveries=0,matched=0,changedSetup=0,possible=0,preferred=0,allowed=0
  const available=new Map<string,Map<string,Item>>()
  for(const {id} of skills)for(const slot of slots)for(const form of forms) {
    const original=await getItem(id,slot,0,form)
    const a=answer(original,0,{error:0})
    const history=[a],entries=casebook(record(history)),check=await recheckPlan(entries,history)
    assert.ok(check,original.id)
    const [pick]=check.picks
    assert.equal(pick.skill,id)
    const sheet=await verify(check,entries,history)
    const item=sheet.questions[0].item
    // Compare the actual shared sheet selector against the complete authored
    // pool. A closer match can exist behind a first, unfamiliar setup.
    if(!available.has(id))available.set(id,await allCases(id))
    const pool=available.get(id)!
    const targeted=[...pool.values()].filter(m=>direct(relation(a,m))&&scenarioId(m)!==scenarioId(original))
    if(targeted.length)possible++
    const freshTargets=targeted.filter(m=>canPreferRecheck(m,history))
    if(freshTargets.length)allowed++
    if(check.plan.items[0].recheck)preferred++
    assert.ok(canPreferRecheck(item,history),original.id)
    assert.equal(direct(pick.relation),!!freshTargets.length,original.id)
    assert.ok(direct(pick.relation),original.id+' '+form)
    assert.notEqual(scenarioId(original),scenarioId(item))
    assert.notEqual(pick.novelty,'repeat')
    if(pick.novelty==='setup')changedSetup++
    const candidate=answer(item,1,{activity:'repair'})
    assert.ok(candidate.grade.correct)
    const reviewed=casebook(record([a,candidate]))[0]
    if (direct(pick.relation)){
      matched++
      assert.ok(targeted.some(t=>scenarioId(t)===scenarioId(item)))
      assert.equal(reviewed.status,'checked')
      assert.equal(reviewed.success?.id,candidate.id)
      if(a.grade.pattern)assert.ok(matchingRule(a,item))
      else assert.equal(original.id,item.id)
    }else{
      assert.equal(reviewed.status,'open')
      assert.equal(reviewed.related?.id,candidate.id)
    }
    visited.add(original.id)
    chosen.add(item.slot)
    deliveries++
  }
  assert.equal(deliveries,960)
  assert.equal(visited.size,480)
  assert.deepEqual(chosen,new Set(recheckSlots))
  assert.equal(matched,allowed)
  t.diagnostic(deliveries+' synthetic first misses · '+changedSetup+' unfamiliar setups · '+matched+' direct checks · '+possible+' possible across all variants')
  t.diagnostic(preferred+' targeted preferences · '+(possible-allowed)+' direct alternatives excluded for answer reuse')
})

async function allCases(id:string){
  const pool=new Map<string,Item>()
  for (const slot of recheckSlots)for(const form of forms)for(let seed=0;seed<20;seed++) {
    const m=await getItem(id,slot,seed,form)
    pool.set(scenarioId(m),m)
  }
  return pool
}

test('every direct comparison can actually elicit the same tagged response in the new problem',async t=>{
  const seen=new Set<string>()
  let matched=0
  for(const {id} of skills)for(const slot of slots)for(const form of forms)for(let seed=0;seed<20;seed++){
    const source=await getItem(id,slot,seed,form)
    for(const [i,error] of source.errors.entries()){
      const signature=JSON.stringify([setupId(source),source.kind,error.pattern,i])
      if(seen.has(signature))continue
      seen.add(signature)
      const miss=answer(source,0,{answer:error.answer})
      assert.ok(['incorrect','partial'].includes(miss.grade.status),signature)
      const check=await prepare([miss])
      assert.ok(check,signature)
      const [pick]=check.picks
      const next=(await assemble(check.plan,[miss],'comparison',at(1))).questions[0].item
      assert.equal(next.skill,source.skill)
      assert.notEqual(scenarioId(next),scenarioId(source))
      assert.ok(recheckSlots.some(slot=>slot===next.slot))
      assert.ok(direct(pick.relation),signature)
      matched++
      assert.ok(!source.application||next.application)
      if(source.kind==='number')assert.ok(next.kind==='number'||next.kind==='vector')
      else if(source.kind!=='single')assert.equal(source.kind,next.kind)
      const signal=miss.grade.pattern
      if(!signal) {
        assert.equal(setupId(next),setupId(source))
        assert.equal(next.kind,source.kind)
        continue
      }
      // Use the delivered item's scoring rule rather than assuming that a
      // matching metadata string describes a reachable incorrect response.
      const before=authoredRule(miss),target=matchingRule(miss,next)
      assert.ok(before&&target&&target.pattern,signature)
      assert.equal(before.pattern,signal,signature)
      const actual=grade(next,target.answer)
      assert.equal(actual.pattern,target.pattern,signature)
      assert.equal(actual.feedback,target.clue,signature)
      assert.deepEqual(decisionFor(source,before),decisionFor(next,target),signature)
    }
  }
  assert.equal(matched,seen.size)
  t.diagnostic(seen.size+' distinct setup and error positions · '+matched+' direct checks')
})

test('the full seed cycle has a readable possible cause for every tagged response and task titles for all practice branches',async t=>{
  const signals=new Set<string>(),titles=new Set<string>(),applications=new Map<string,Set<string>>()
  for (const {id} of skills)for (const slot of slots)for(const form of forms)for(let seed=0;seed<20;seed++) {
    const m=await getItem(id,slot,seed,form)
    for(const error of m.errors)if(error.pattern) {
      const step=stepFor(error.pattern)
      assert.notEqual(step.cause,'unknown',error.pattern)
      assert.ok(step.step.trim().length>2)
      signals.add(error.pattern)
    }
    if(reserved.has(slot))continue
    const title=taskTitle(m)
    assert.ok(title.length>=8&&title.length<80&&title!==id)
    assert.doesNotMatch(title,/opt-\d|[=±]|\d+\s*(N|mm|m|s|°|kPa)\b/)
    if(slot==='transfer') {
      const seen=applications.get(id)??new Set()
      seen.add(title);applications.set(id,seen)
    }else titles.add(title)
  }
  assert.equal(titles.size,288+Object.keys(reviews).length+Object.keys(followups).length)
  assert.equal(applications.size,48)
  assert.ok([...applications.values()].every(names=>names.size===2))
  assert.equal(stepFor('unknown-token').cause,'unknown')
  assert.equal(stepFor('__proto__').cause,'unknown')
  t.diagnostic(signals.size+' authored signals · '+titles.size+' ordinary titles · 96 named transfers')
})

test('the 192 reserved tasks each have a specific comparison in practice, separate from a direct check',async t=>{
  const mappings=new Set<string>(),wording=new Set<string>()
  let examples=0
  for(const {id} of skills)for(const form of forms)for(const seed of [0,1]) {
    const ordinary=await Promise.all(recheckSlots.map(slot=>getItem(id,slot,seed,form)))
    for(const slot of reserved) {
      const source=await getItem(id,slot,seed,form)
      const related=ordinary.filter(to=>connection(source,to))
      assert.equal(related.length,1,source.id)
      const [comparison]=related
      assert.notEqual(comparison.slot,'transfer')
      const line=connection(source,comparison)!
      assert.ok(line.length>=35&&line.length<160,line)
      assert.doesNotMatch(line,/opt-[0-9]|[=±]|\d+\s*(?:N|mm|m|s|°|kPa)\b|correct answer/)
      assert.ok(!line.includes(source.stem)&&!line.includes(comparison.stem))
      assert.equal(connection(source,source),undefined)
      assert.equal(connection(source,{...comparison,skill:id==='01-01'?'01-02':'01-01'}),undefined)
      assert.equal(connection(comparison,source),undefined)
      mappings.add(source.id+' → '+comparison.id)
      wording.add(line)
      examples++
    }
  }
  assert.equal(mappings.size,192)
  assert.equal(wording.size,192)
  t.diagnostic(examples+' source and comparison pairs on both forms · '+wording.size+' original explanations')
})

test('all 48 paired comparisons work in both directions and remain specific to their intended setups',async()=>{
  const lines=new Set<string>()
  for(const {id} of skills) {
    const setups=new Map<string,Item>()
    for(const m of (await allCases(id)).values())setups.set(setupId(m),m)
    const matches=[]
    for(const from of setups.values())for(const to of setups.values()){
      const line=comparison(from,to)
      assert.equal(line,comparison(to,from))
      if(!line)continue
      assert.notEqual(from.id,to.id)
      assert.ok(line.length>=45&&line.length<160,line)
      assert.doesNotMatch(line,/opt-[0-9]|[=±]|\d+\s*(?:N|mm|m|s|°|kPa)\b|correct answer/)
      assert.ok(!line.includes(from.stem)&&!line.includes(to.stem))
      lines.add(line)
      matches.push([from,to])
    }
    assert.equal(matches.length,2,id)
    assert.equal(matches[0][0],matches[1][1])
    assert.equal(matches[0][1],matches[1][0])
  }
  assert.equal(lines.size,48)
  const wrench=answer(await getItem('04-01','apply'),0,{error:'projection'})
  const check=await prepare([wrench])
  assert.match(check!.picks[0].why,/wrench question.*controller.*same step/)
})

test('prioritize setbacks and repeated clues, keep one task per topic and distinguish personal resolution',async()=>{
  const a=answer(await getItem('04-01','apply'),0,{error:'projection'})
  const b=answer(await getItem('04-01','debug'),1,{error:'projection'})
  const c=answer(await getItem('04-01','apply',1),2,{error:'projection',tries:2,question:a.question})
  const d=answer(await getItem('11-03','apply'),3)
  const e=answer(await getItem('11-03','transfer'),4,{error:'temperature-power'})
  const f=answer(await getItem('06-03','test1'),5,{error:0,confidence:'sure'})
  const g=answer(await getItem('02-01','exam'),6,{error:0})
  const h=answer(await getItem('08-02','test2'),30,{error:0,confidence:'sure'})
  const rows=[g,f,c,d,e,b,a,a,h],book=record(rows)
  const entries=casebook(book),short=shortlist(entries)
  assert.deepEqual(short.map(r=>r.a.id),[e.id,b.id,f.id])
  assert.equal(recheckOrigin(short),recheckOrigin(short.toReversed()))
  assert.equal(shortlist(casebook(book,new Set([e.id])))[0].a.id,b.id)
  assert.equal(shortlist(entries,1)[0].a.id,e.id)
  assert.equal(shortlist(entries,2).length,2)
  assert.throws(()=>shortlist(entries,0),RangeError)
  assert.throws(()=>shortlist(entries,4),RangeError)
  assert.equal(await recheckPlan([],rows),undefined)
  assert.equal(await recheckPlan(entries.filter(r=>r.status==='future'),rows),undefined)
  const check=await recheckPlan(entries,rows)
  assert.ok(check)
  assert.deepEqual(check,await recheckPlan(entries.toReversed(),rows.toReversed()))
  assert.deepEqual(check.picks.map(p=>p.entry),short.map(e=>e.a.id))
  const sheet=await verify(check,entries,rows)
  const saved={key:'sheet:'+sheet.id,at:at(11),rev:'one',value:sheet}
  assert.ok(transferable(saved))
  assert.deepEqual(parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries:[saved]})),[saved])
})

test('the delayed setup changes after an assisted attempt and the planner preserves the actual review schedule',async()=>{
  const concept=answer(await getItem('06-03','concept'),0)
  const apply=answer(await getItem('06-03','apply'),.01)
  const engraver=answer(await getItem('06-03','transfer'),8,{error:'span',hints:1})
  const history=[concept,apply,engraver]
  const book=record(history),e=book['06-03'],snapshot=JSON.stringify(e)
  assert.equal(e.state,'Independent')
  assert.equal(e.needsApplication,true)
  const entries=casebook(book)
  const check=await recheckPlan(entries,history)
  assert.ok(check)
  const [pick]=check.picks
  assert.equal(pick.slot,'transfer')
  assert.equal(pick.label,'Inspection bridge depth')
  assert.equal(pick.novelty,'setup')
  const sheet=await verify(check,entries,history)
  assert.equal(JSON.stringify(e),snapshot)
  const reply=answer(sheet.questions[0].item,11,{activity:'repair'})
  assert.equal(record([...history,reply],11)['06-03'].state,'Retained')
  assert.equal(record([...history,{...reply,hints:1}],11)['06-03'].state,'Independent')
})

test('the selector avoids a previously revealed or future-dated version and counts a skip plus its solution once',async()=>{
  const wrong=answer(await getItem('04-01','apply'),0,{error:'projection'})
  const first=await prepare([wrong])
  assert.ok(first)
  const m=(await assemble(first.plan,[wrong],'a',at(1))).questions[0].item
  const omission=answer(m,1,{answer:''})
  const future=answer(m,17,{question:omission.question,reveal:true})
  const history=[wrong,omission,future]
  const entries=casebook(record(history))
  const next=await recheckPlan(entries,history)
  assert.ok(next)
  const sheet=await verify(next,entries,history)
  assert.notEqual(scenarioId(m),scenarioId(sheet.questions[0].item))
  assert.notEqual(next.picks[0].novelty,'repeat')
})

test('all 48 exhausted pools disclose repeats, then select the sole fresh alternative without touching a reserved pool',async t=>{
  let scenarios=0
  for (const {id} of skills) {
    const a=answer(await getItem(id,'test1'),0,{error:0})
    const pool=await allCases(id)
    scenarios+=pool.size
    const rows=[a,...[...pool.values()].map((m,i)=>answer(m,1+i/100,{reveal:true}))]
    const entries=casebook(record(rows))
    const full=await recheckPlan(entries,rows)
    assert.ok(full)
    const [pick]=full.picks
    assert.equal(pick.novelty,'repeat',id)
    assert.equal(pick.exposure,'solution')
    assert.match(pick.why,/opened this solution.*cannot add first-try evidence/)
    const sheet=await verify(full,entries,rows)
    assert.ok(duplicates(sheet.questions[0].item,rows))
    const revised=answer(sheet.questions[0].item,9,{activity:'repair'})
    assert.equal(record([...rows,revised])[id].eligible.length,0)
    const last=rows.pop()!
    const oneLeft=await prepare(rows)
    assert.ok(oneLeft)
    const other=await verify(oneLeft,casebook(record(rows)),rows)
    assert.notEqual(oneLeft.picks[0].novelty,'repeat')
    assert.equal(scenarioId(other.questions[0].item),scenarioId(last.item))
  }
  t.diagnostic(scenarios+' distinct practice and transfer cases reached across 48 pools')
})
