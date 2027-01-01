import assert from 'node:assert/strict'
import test from 'node:test'
import {answerText,getItem,grade,scenarioId,setupId,setupIds,setupLabel,type Item,type Slot} from '../../src/bank'
import {followups} from '../../src/bank/checks'
import {compareSubmission} from '../../src/core/attemptComparison'
import {sameResponse} from '../../src/core/exposure'
import {parseArchive} from '../../src/core/records'
import {assemble,canPreferRecheck,chapterPlan,examPlan,finish,freshItem,response,validate,type Sheet,type Plan} from '../../src/core/sheets'
import {identity,withPrior,type Attempt,type Submission} from '../../src/core/study'
import {probeFor} from '../../src/course/coach'
import {casebook,direct,recheckPlan,recheckSlots,relation} from '../../src/recovery'
import {decisionFor,matchingRule,sameError} from '../../src/recovery/decisions'
import {earlierItem,previousWorkshop} from '../bank/previous-workshop'
import {answer,at,record} from './examples'

const forms=['A','B'] as const
const pool=new Map<string,Promise<Item[]>>()
function cases(id:string) {
  if(!pool.has(id))pool.set(id,(async()=>{
    const unique=new Map<string,Item>()
    for(const form of forms)for(let seed=0;seed<20;seed++){
      const q=await getItem(id.slice(0,5),id.slice(6) as Slot,seed,form)
      const key=scenarioId(q)
      if(!unique.has(key))unique.set(key,q)
    }
    return [...unique.values()]
  })())
  return pool.get(id)!
}
const primary=async(id:string)=>(await cases(id)).filter(q=>q.setup!=='alternate')
const scoped=async(id:string)=>(await cases(id)).filter(q=>q.setup===followups[id][0])
const entry=(a:Attempt,history:Attempt[])=>casebook(record(history)).find(e=>e.a.id===a.id)!

test('every old question, submitted answer, feedback and flag reopens beside the new delivery of its seed',async t=>{
  let count=0,errors=0
  for(const {q,label,roles} of previousWorkshop){
    const current=await getItem(q.skill,q.slot,q.seed,q.form)
    assert.notEqual(identity(current),identity(q))
    assert.equal(setupId(current),setupId(q))
    assert.equal(setupLabel(q),label)
    assert.deepEqual(q.errors.map(r=>decisionFor(q,r)),roles)
    const sameBeam=q.id==='06-03-exam'
    assert.equal(scenarioId(current)===scenarioId(q),sameBeam)
    assert.equal(sameResponse(current,q),sameBeam)
    for(const [i,value] of [q.key,...q.errors.map(r=>r.answer)].entries()){
      const draft:Sheet={
        id:'earlier-'+count,kind:q.slot==='exam'?'cumulative':q.slot==='transfer'?'transfer':'chapter',
        title:'Independent check',version:2,form:q.form,started:at(0),deadline:0,origin:'',returnTo:'',
        index:0,review:false,finished:0,
        questions:[{...response(q),answer:value,confidence:'sure',flag:true,notes:'Check these units on review.'}],
      }
      const written=q.slot==='transfer'?undefined:finish(draft,'saved',at(1))
      const original=written?.rows[0]??answer(q,1,{answer:value,confidence:'sure',question:draft.id+'-0'})
      const saved=written??original
      const next=answer(current,2)
      const entries=[
        {key:'sheet:'+draft.id,rev:'draft',at:at(0),value:draft},
        {key:(written?'submit:':'answer:')+saved.id,rev:'first',at:at(1),value:saved},
        {key:'answer:'+next.id,rev:'latest',at:at(2),value:next}
      ]
      for(const schema of [1,2]){
        const [one,two,three]=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries}))
        assert.deepEqual(one.value,draft)
        assert.deepEqual(two.value,saved)
        assert.deepEqual(three.value,next)
        if(written)assert.deepEqual(finish(one.value as Sheet,'saved',at(1)),written)
        const past=written?(two.value as Submission).rows[0]:two.value as Attempt
        assert.deepEqual(JSON.parse(JSON.stringify(validate((one.value as Sheet).questions[0]))),past.grade)
        assert.equal(answerText(past.item,past.answer),answerText(q,value))
        assert.equal(past.grade.correct,!i)
        assert.equal(past.grade.feedback,i?q.errors[i-1].clue:q.solution)
        assert.equal(withPrior(next,[past]).prior,sameBeam?'question':'setup')
        count++
      }
      if(!i)continue
      const miss=original
      const history=[miss]
      const selected=await recheckPlan(casebook(record(history)),history)
      assert.ok(selected)
      const target=(await assemble(selected.plan,history,'repair',at(2))).questions[0].item
      assert.ok(recheckSlots.some(slot=>slot===target.slot))
      assert.ok(direct(relation(miss,target)),q.id+' '+q.errors[i-1].pattern)
      assert.ok(canPreferRecheck(target,history))
      const rule=matchingRule(miss,target)
      assert.ok(rule)
      assert.ok(sameError(miss,answer(target,2,{answer:rule.answer})))
      const solved=withPrior(answer(target,2,{activity:'repair'}),history)
      assert.equal(entry(miss,[miss,solved]).status,'checked')
      errors++
    }
  }
  assert.equal(errors,103)
  assert.equal(count,2*(42+errors))
  t.diagnostic(count+' archive replays with '+errors+' successful fresh repairs of earlier mistakes')
})

test('neither an older nor a newer success closes a miss on the other edition',async t=>{
  let comparisons=0
  for(const {q} of previousWorkshop)for(const current of await primary(q.id)){
    for(const [source,target] of [[q,current],[current,q]]){
      const correct=answer(target,1)
      const e=record([answer(source,0),correct])[source.skill]
      assert.equal(e.independent,undefined)
      assert.equal(e.families.length,1)
      // A shared setup cannot count as an unfamiliar application, even
      // across editions. Separate data/prose forms keep their own setup.
      if(setupId(source)===setupId(target))assert.ok(!e.newApplications.some(a=>a.id===correct.id))
      for(const [error] of source.errors.entries()){
        const miss=answer(source,0,{error})
        assert.ok(!direct(relation(miss,target)))
        assert.equal(matchingRule(miss,target),undefined)
        for(const [i] of target.errors.entries())assert.ok(!sameError(miss,answer(target,1,{error:i})))
        assert.equal(entry(miss,[miss,correct]).status,'open')
        comparisons++
      }
    }
  }
  const old=earlierItem('02-02-transfer'),current=await getItem('02-02','transfer')
  for(const [one,two,scale] of [[old,current,'-5600'],[current,old,'1600']] as const){
    for(const [value,signal] of [[scale,'scale'],['-6.1',undefined]] as const){
      const miss=answer(one,0,{answer:value})
      assert.equal(miss.grade.pattern,signal)
      assert.equal(relation(miss,two),'related')
      assert.equal(entry(miss,[miss,answer(two,1)]).status,'open')
    }
  }
  assert.equal(comparisons,1454)
  t.diagnostic(comparisons+' cross-edition comparisons rejected in both directions')
})

test('authored follow-ups match the original decision and exercise it twice without copying the response',async t=>{
  let directPairs=0,ordinary=0
  for(const [id,[setup,origin]] of Object.entries(followups)){
    const skill=id.slice(0,5)
    const targets=await scoped(id)
    assert.equal(targets.length,2)
    const [a,b]=targets
    assert.equal(a.setup,setup)
    assert.equal(setupId(a),setupId(b))
    assert.ok(!sameResponse(a,b))
    assert.notEqual(scenarioId(a),scenarioId(b))
    const sources=origin==='transfer'
      ? previousWorkshop.filter(({q})=>q.skill===skill).map(({q})=>q)
      : await primary(skill+'-'+origin)
    for(const source of sources)for(const [error,rule] of source.errors.entries()){
      const miss=answer(source,0,{error})
      for(const target of targets){
        assert.ok(canPreferRecheck(target,[miss]))
        assert.equal(relation(miss,target),'step')
        const match=matchingRule(miss,target)
        assert.ok(match)
        assert.equal(match.pattern,rule.pattern)
        assert.deepEqual(decisionFor(source,rule),decisionFor(target,match))
        for(const [i,choice] of target.errors.entries()){
          const again=answer(target,1,{error:i})
          assert.equal(again.grade.feedback,choice.clue)
          assert.equal(sameError(miss,again),choice===match)
        }
        const eligible=answer(target,1,{activity:'repair'})
        assert.equal(entry(miss,[miss,eligible]).status,'checked')
        for(const assist of [{hints:1},{reveal:true},{confidence:'guess' as const},{try:2},{prior:'question' as const}]){
          assert.equal(entry(miss,[miss,{...eligible,...assist}]).status,'open')
        }
        directPairs++
      }
    }
    for(const [one,two] of [[a,b],[b,a]]){
      for(const [error] of one.errors.entries()){
        const miss=answer(one,0,{error})
        const match=matchingRule(miss,two)
        assert.ok(match,id)
        assert.equal(relation(miss,two),'task')
        assert.ok(canPreferRecheck(two,[miss]))
        const check=withPrior(answer(two,1),[miss])
        assert.equal(check.prior,'setup')
        assert.equal(entry(miss,[miss,check]).status,'checked')
        assert.equal(record([answer(one,0),check])[skill].independent,undefined)
        ordinary++
      }
    }
  }
  assert.equal(directPairs,258)
  assert.equal(ordinary,48)
  t.diagnostic(directPairs+' pairings from paper to follow-up, '+ordinary+' from practice to another reading')
})

test('the fresh setup remains reachable on both forms after every earlier setup has been opened',async t=>{
  let checks=0,forced=0
  for(const [id,[setup,origin]] of Object.entries(followups)){
    const skill=id.slice(0,5),slot=id.slice(6) as Slot
    const key=id+':'+setup
    const ordinary=new Map<string,Item>()
    for(const candidate of recheckSlots)for(const q of await cases(skill+'-'+candidate)){
      if(setupId(q)!==key)ordinary.set(setupId(q),q)
    }
    const previous=[...ordinary.values()].map((q,i)=>answer(q,0,i%2?{reveal:true}:{hints:1}))
    assert.deepEqual(new Set([...ordinary.keys(),key].filter(k=>k.startsWith(id+':'))),new Set(setupIds(skill,slot)))
    for(const form of forms){
      const offered=new Set<string>()
      for(let seed=0;seed<60;seed++){
        const fresh=await freshItem({skill,slot,form},previous,seed)
        assert.equal(setupId(fresh),key)
        assert.ok(canPreferRecheck(fresh,previous))
        offered.add(scenarioId(fresh))
        checks++
      }
      assert.equal(offered.size,2)
    }
    const source=origin==='transfer'?earlierItem(skill+'-'+origin):await getItem(skill,origin)
    for(const [error] of source.errors.entries()){
      const miss=answer(source,1,{error})
      const history=[...previous,miss]
      const request=await recheckPlan(casebook(record(history)),history)
      assert.ok(request)
      assert.equal(request.picks[0].relation,'step')
      assert.equal(request.picks[0].novelty,'setup')
      assert.equal(request.picks[0].exposure,undefined)
      const issue=(await assemble(request.plan,history,'fresh',at(2))).questions[0].item
      assert.equal(setupId(issue),key)
      assert.ok(canPreferRecheck(issue,history))
      assert.equal(entry(miss,[...history,withPrior(answer(issue,2),history)]).status,'checked')
      // Another window opens the selected solution after preview. Its
      // stored seed can no longer select that answer. A cached response
      // to the already opened item must leave the original miss open.
      for(const exposure of [answer(issue,1.5,{hints:1}),answer(issue,1.5,{reveal:true})]){
        const synced=[...history,exposure]
        assert.ok(!canPreferRecheck(issue,synced))
        const later=(await assemble(request.plan,synced,'late',at(2))).questions[0].item
        assert.notEqual(scenarioId(issue),scenarioId(later))
        assert.ok(!sameResponse(issue,later))
        const copied=withPrior(answer(issue,2),synced)
        assert.equal(copied.prior,'question')
        assert.equal(entry(miss,[...synced,copied]).status,'open')
        forced++
      }
    }
  }
  assert.equal(checks,1080)
  assert.equal(forced,48)
  t.diagnostic(checks+' shifted starts, '+forced+' notebook checks after the target opened in another window')
})

test('all four revised delayed tasks offer another direct check after a first and a repeated miss',async t=>{
  let checks=0
  for(const skill of ['02-02','05-04','07-04','10-04']){
    const all=await primary(skill+'-transfer')
    assert.equal(all.length,3)
    for(const q of all)for(const [error] of q.errors.entries()){
      const initial=answer(q,0,{error})
      const history=[initial]
      for(const day of [1,2]){
        const request=await recheckPlan([entry(initial,history)],history)
        assert.ok(request)
        assert.equal(request.picks[0].relation,'task')
        const next=(await assemble(request.plan,history,'delayed-'+day,at(day))).questions[0].item
        assert.equal(next.revision,2)
        assert.equal(setupId(next),setupId(q))
        assert.ok(canPreferRecheck(next,history))
        for(const past of history){
          assert.ok(!grade(next,past.item.key).correct)
          assert.ok(!sameResponse(next,past.item))
        }
        const check=matchingRule(initial,next)
        assert.ok(check)
        const repeat=answer(next,day,{answer:check.answer})
        assert.ok(sameError(initial,repeat))
        const result=day===1?repeat:answer(next,day,{activity:'repair'})
        history.push(withPrior(result,history))
        assert.equal(entry(initial,history).status,day===1?'open':'checked')
        checks++
      }
      assert.equal(record(history)[skill].independent,undefined)
    }
  }
  assert.equal(checks,102)
  t.diagnostic(checks+' issued delayed repairs with no prior passing answer accepted')
})

test('an identical cooling minimum or an old beam answer earns no credit on another device',async()=>{
  const current=await getItem('11-02','test2')
  assert.ok(current.kind==='design')
  // 29 W and 28.5 W both require 12 W/(m²·K) on this cooler.
  const other={...current,stem:current.stem.replace('28.5 W','29 W'),params:[29,...current.params.slice(1)]}
  assert.notEqual(scenarioId(current),scenarioId(other))
  for(let h=1;h<=24;h++){
    assert.equal(grade(other,[String(h)]).correct,h===12)
    assert.equal(grade(current,[String(h)]).correct,h===12)
  }
  const pairs:[Item,Item][]=[[current,other]]
  for(const {q} of previousWorkshop)if(q.id==='06-03-exam'){
    const revised=await getItem(q.skill,q.slot,q.seed,q.form)
    assert.equal(scenarioId(q),scenarioId(revised))
    pairs.push([q,revised])
  }
  for(const [source,target] of pairs){
    assert.ok(sameResponse(source,target))
    for(const exposed of [answer(source,0),answer(source,0,{hints:1}),answer(source,0,{reveal:true})]){
      const later=answer(target,2)
      assert.equal(withPrior(later,[exposed]).prior,'question')
      const synced=record([later,exposed])[source.skill]
      assert.ok(!synced.firsts.some(a=>a.id===later.id))
      assert.ok(!synced.eligible.some(a=>a.id===later.id))
      const next=await freshItem({skill:source.skill,slot:source.slot,form:source.form},[exposed],target.seed,true)
      assert.ok(!sameResponse(next,source))
    }
  }
})

test('a previous paper keeps its score and no changed decision counts as a matched recovery',async()=>{
  const plans:Plan[]=[examPlan('A')]
  for(const chapter of ['01','03','11'])for(const form of forms)plans.push(chapterPlan(chapter,form))
  let excluded=0
  for(const [i,plan] of plans.entries()){
    const first=await assemble(plan,[],'paper-'+i,at(0))
    const archive=new Set<string>()
    for(const r of first.questions){
      const previous=previousWorkshop.find(({q})=>q.id===r.item.id&&q.seed===r.item.seed&&q.form===r.item.form)
      if(previous){
        r.item=previous.q
        archive.add(previous.q.id)
      }
      r.answer=previous?r.item.errors[0].answer:r.item.key
    }
    const before=finish(first,'earlier',at(.001))
    assert.equal(archive.size,plan.kind==='chapter'?1:2)
    const original=JSON.stringify(before)
    const later=await assemble(plan,before.rows,'revised-'+i,at(1))
    for(const r of later.questions)r.answer=r.item.key
    const after=finish(later,'later',at(1.001))
    const comparison=compareSubmission(after,[before],record([...before.rows,...after.rows]))
    assert.ok(comparison)
    assert.equal(comparison.excluded.structure,archive.size)
    assert.equal(comparison.counts.recovered,0)
    assert.ok(!comparison.pairs.some(p=>archive.has(p.before.item.id)))
    assert.equal(JSON.stringify(before),original)
    excluded+=archive.size
  }
  assert.equal(excluded,8)
})

test('coach comparisons retain the apparatus and keep a worked response out of the question',async()=>{
  const topics:Record<string,string[]>={
    '01-04':['observer'],'02-02':['rate-order','continuity','slowing','local-global'],
    '03-04':['last-pulse'],'04-01':['couple-origin'],'05-04':['angle','rim-length','twist-power'],
    '06-03':['section-pair'],'07-04':['half-cycle','step-decay','interval-count','ridge-count'],
    '10-04':['curve-gap','shape','shift'],'11-02':['fin-area','film-limit','optimization']
  }
  const ids=[...new Set(previousWorkshop.map(({q})=>q.id)),...Object.keys(followups)]
  for(const id of ids)for(const q of id in followups?await scoped(id):await primary(id)){
    for(const [error] of q.errors.entries()){
      const p=await probeFor(answer(q,0,{error}))
      assert.ok(p)
      assert.ok(topics[q.skill].includes(p.topic),q.id+' '+p.topic)
      assert.ok(!p.question.includes(q.stem))
      assert.ok(!p.explanation.includes(q.solution))
    }
  }
})

test('the two sampling windows retain the same decisions, separate item identities and one evidence family',async()=>{
  const items=(await cases('02-02-mixed')).filter(q=>q.setup==='alternate')
  assert.equal(items.length,2)
  const original=items.find(q=>!q.revision)!,left=items.find(q=>q.revision===2)!
  assert.ok(original.kind==='single'&&left.kind==='single')
  assert.equal(setupId(original),setupId(left))
  assert.equal(original.version,left.version)
  assert.ok(!sameResponse(original,left))
  // A smooth pulse v(t) = −1 − sin²(πt) on 0 ≤ t ≤ 1 has a
  // signed mean of −1.5 and peak speed 2. Its endpoint readings
  // reject both a positive answer and the negative peak value.
  const n=100
  const trace=Array.from({length:n},(_,i)=>-1-Math.sin(Math.PI*i/n)**2)
  const mean=trace.reduce((a,v)=>a+v,0)/n
  assert.ok(mean<0&&Math.abs(mean)<Math.max(...trace.map(Math.abs)))
  assert.ok(Math.abs(mean+1.5)<1e-12)
  assert.equal(answerText(left,left.key),'The estimate is negative and its magnitude is below the peak speed.')
  for(const [a,b] of [[original,left],[left,original]]){
    for(const [error,rule] of a.errors.entries()){
      const miss=answer(a,0,{error})
      const target=matchingRule(miss,b)
      assert.equal(target?.pattern,rule.pattern)
      assert.equal(relation(miss,b),'task')
      const check=withPrior(answer(b,1),[miss])
      assert.equal(check.prior,'setup')
      assert.equal(entry(miss,[miss,check]).status,'checked')
    }
  }
  assert.equal(record([answer(original,0),answer(left,1)])['02-02'].independent,undefined)
})

test('an earlier result or a specific mistake cannot earn a mark by copying it into the paired application',async t=>{
  // Compare the displayed conclusion, never the shuffled option ID.
  // On the two-impulse question the equivalent signed entry is the
  // momentum. The practice space takes that single number directly.
  function responseValue(q:Item,input:Item['key']){
    if(!('choices' in q))return input
    const label=answerText(q,input)
    if(q.id!=='03-04-test2')return label
    if(label==='It stops completely.')return '0'
    const match=label.match(/^It moves (left|right) with momentum magnitude ([\d.]+) N·s\./)
    assert.ok(match,label)
    return (match[1]==='left'?'-':'')+match[2]
  }
  let checked=0
  for(const [id,[,origin]] of Object.entries(followups)){
    const reserved=id.slice(0,6)+origin
    const earlier=previousWorkshop.filter(({q})=>q.id===reserved).map(({q})=>q)
    for(const practice of await scoped(id))for(const source of [...earlier,...await cases(reserved)]){
      for(const [a,b] of [[practice,source],[source,practice]]){
        for(const value of [a.key,...a.errors.map(e=>e.answer)]){
          const shown=responseValue(a,value)
          const passes='choices' in b?shown===responseValue(b,b.key):grade(b,shown).correct
          assert.ok(!passes,setupId(a)+' to '+setupId(b)+' reused '+JSON.stringify(shown))
          checked++
        }
      }
    }
  }
  assert.equal(checked,1524)
  t.diagnostic(checked+' bidirectional checks including the previous papers and the ordinary transfers')
})
