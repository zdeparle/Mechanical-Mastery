import assert from 'node:assert/strict'
import test from 'node:test'
import {answerText,getItem,grade,scenarioId,setupId,type Item} from '../../src/bank'
import {parseArchive} from '../../src/core/records'
import {assemble,finish,freshItem,response,type Sheet} from '../../src/core/sheets'
import {identity,withPrior,type Attempt,type Submission} from '../../src/core/study'
import {probeFor} from '../../src/course/coach'
import {casebook,recheckPlan,recheckSlots,relation} from '../../src/recovery'
import {decisionFor,matchingRule,sameError} from '../../src/recovery/decisions'
import {changedTasks,earlierQuestion,forms,savedSeeds} from '../bank/earlierAssessments'
import {answer,at,record} from './examples'

const fit=changedTasks.find(t=>t.skill==='12-01')!
const published=(q:Item)=>q.slot!=='exam'||q.form===(Number(q.skill[4])%2?'A':'B')
const responses=(q:Item)=>[q.key,...q.errors.map(e=>e.answer)]

test('all former decisions and their targeted follow-ups survive archival and regrading',async t=>{
  let settings=0,errors=0
  for(const task of changedTasks){
    const originals=new Map<string,Item>()
    for(const seed of savedSeeds)for(const form of forms){
      const q=earlierQuestion(task,seed,form)
      if(published(q))originals.set(scenarioId(q),q)
    }
    assert.equal(originals.size,task.original)
    for(const q of originals.values()){
      settings++
      for(const [index,rule] of q.errors.entries()){
        const row=answer(q,0,{error:index,confidence:'sure'})
        const entries=[{key:'answer:'+row.id,at:row.at,rev:'a',value:row}]
        const miss=parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries}))[0].value as Attempt
        assert.deepEqual(miss,row)
        assert.equal(miss.grade.feedback,rule.clue)
        assert.equal(miss.grade.pattern,rule.pattern)
        const history=[miss]
        const ledger=casebook(record(history))
        const pick=await recheckPlan(ledger,history)
        assert.ok(pick,q.id)
        assert.equal(pick.picks[0].relation,'step',q.id)
        const sheet=await assemble(pick.plan,history,'earlier-'+errors,at(1))
        const target=sheet.questions[0].item
        assert.ok(recheckSlots.some(s=>s===target.slot))
        assert.equal(relation(miss,target),'step')
        const again=matchingRule(miss,target)
        assert.ok(again,q.id+' '+String(rule.pattern))
        assert.ok(sameError(miss,answer(target,1,{answer:again.answer,activity:'repair'})))
        const correct=withPrior(answer(target,1,{activity:'repair'}),history)
        const entry=casebook(record([miss,correct])).find(e=>e.a.id===miss.id)
        assert.equal(entry?.status,'checked')
        assert.equal(entry?.success?.id,correct.id)
        errors++
      }
    }
  }
  assert.equal(settings,80)
  t.diagnostic(settings+' archived scenarios, '+errors+' historical error paths')
})

test('the same clearance seed can restore an old draft, original submission and revised reading independently',async t=>{
  let replays=0
  for(const seed of savedSeeds)for(const form of forms){
    const earlier=earlierQuestion(fit,seed,form)
    const current=await getItem(fit.skill,fit.slot,seed,form)
    if(current.version!==2)continue
    assert.notEqual(identity(earlier),identity(current))
    assert.notEqual(scenarioId(earlier),scenarioId(current))
    assert.equal(setupId(earlier),setupId(current))
    const old:Item=JSON.parse(JSON.stringify(earlier))
    delete old.setup
    assert.equal(setupId(old),setupId(current))
    const carry=withPrior(answer(current,2),[answer(old,0,{reveal:true})])
    assert.equal(carry.prior,'setup')
    assert.equal(withPrior(answer(old,3),[answer(earlier,1)]).prior,'question')
    for(const [i,value] of responses(old).entries()){
      const initial:Sheet={
        id:'test-'+seed+'-'+form+'-'+i,kind:'placement',version:2,form,title:'Find a starting point',
        started:at(0),deadline:0,index:0,review:false,finished:0,origin:'',returnTo:'',
        questions:[{...response(old),answer:value,confidence:'sure'}],
      }
      const submitted=finish(initial,'older',at(1))
      const revised=answer(current,2,{answer:responses(current)[i]})
      for(const schema of [1,2]){
        const entries=[
          {key:'sheet:'+initial.id,rev:'draft',at:at(0),value:initial},
          {key:'submit:'+submitted.id,rev:'submitted',at:at(1),value:submitted},
          {key:'answer:'+revised.id,rev:'newer',at:at(2),value:revised},
        ]
        const [draft,saved,now]=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries}))
        const sheet=draft.value as Sheet,report=saved.value as Submission,later=now.value as Attempt
        assert.deepEqual(sheet,initial)
        assert.deepEqual(report,submitted)
        assert.deepEqual(finish(sheet,'older',at(1)),report)
        assert.deepEqual(report.rows[0].grade,JSON.parse(JSON.stringify(grade(old,value))))
        assert.equal(report.rows[0].grade.correct,i===0)
        assert.equal(report.rows[0].grade.feedback,i===0?old.solution:old.errors[i-1].clue)
        assert.equal(answerText(report.rows[0].item,value),answerText(old,value))
        assert.deepEqual(later,revised)
        assert.equal(later.grade.correct,i===0)
        assert.equal(later.grade.feedback,i===0?current.solution:current.errors[i-1].clue)
        assert.equal(withPrior(later,report.rows).prior,'setup')
        if(!i)assert.deepEqual(record([...report.rows,later])[fit.skill].families,[old.id])
        replays++
      }
    }
  }
  assert.ok(replays>=96)
  t.diagnostic(replays+' restored clearance responses in two archive schemas')
})

test('new measurements preserve test marks and distinguish a known response from a fresh one',async t=>{
  let deliveries=0,reused=0
  for(const task of changedTasks){
    const {slot,skill}=task
    const formsToTest=slot==='exam'?forms.filter(f=>f===(Number(skill[4])%2?'A':'B')):forms
    for(const form of formsToTest)for(const start of [0,3,11,19,811631]){
      const history:Attempt[]=[]
      const seen=new Set<string>()
      for(let seed=0;seed<task.cycle;seed++){
        const old=earlierQuestion(task,seed,form)
        if(seen.has(scenarioId(old)))continue
        seen.add(scenarioId(old))
        history.push(answer(old,0,{reveal:true}))
      }
      assert.equal(seen.size,task.original)
      for(let n=task.original;n<task.total;n++){
        const item=await freshItem({slot,skill,form},history,start+n,slot==='exam')
        if(slot==='exam')assert.equal(item.form,form)
        assert.equal(item.slot,slot)
        assert.equal(item.skill,skill)
        assert.ok(!seen.has(scenarioId(item)),item.id)
        const next=withPrior(answer(item,1),history)
        // A new table can still ask for the same winning frame or stop.
        // Compare actual labels separately from the production key.
        const known=history.some(a=>setupId(a.item)===setupId(item)&&
          answerText(a.item,a.item.key)===answerText(item,item.key))
        assert.equal(next.prior,known?'question':'setup',item.id)
        assert.ok(next.grade.correct)
        assert.equal(next.grade.score,1)
        assert.equal(record([...history,next])[skill].eligible.some(a=>a.id===next.id),!known)
        if(known)reused++
        seen.add(scenarioId(item))
        history.push(next)
        deliveries++
      }
      const exhausted=await freshItem({slot,skill,form},history,start,slot==='exam')
      assert.equal(withPrior(answer(exhausted,2),history).prior,'question')
      const evidence=record(history)[skill]
      assert.deepEqual(evidence.families,[exhausted.id])
      assert.equal(evidence.newApplications.length,0)
      assert.equal(evidence.independent,undefined)
    }
  }
  assert.equal(deliveries,380)
  assert.equal(reused,40)
  t.diagnostic(deliveries+' new measurements after earlier solutions, '+(deliveries-reused)+' distinct responses')
})

test('each additional miss keeps the same coached decision and leaves the assessed answer out of its probe',async t=>{
  let errors=0
  for(const task of changedTasks){
    const seen=new Set<string>()
    for(let seed=0;seed<20;seed++)for(const form of forms){
      const q=await getItem(task.skill,task.slot,seed,form)
      if(!published(q)||seen.has(scenarioId(q)))continue
      seen.add(scenarioId(q))
      if(seed<task.cycle)continue
      const old=earlierQuestion(task,seed,form)
      for(const [i,error] of q.errors.entries()){
        const before=answer(old,0,{error:i}),now=answer(q,1,{error:i})
        assert.deepEqual(decisionFor(q,error),decisionFor(old,old.errors[i]),q.id)
        const coach=await probeFor(now)
        assert.ok(coach,q.id)
        assert.equal(coach.id,(await probeFor(before))?.id,q.id)
        assert.notEqual(coach.question,q.stem)
        for(const label of [coach.right,coach.other]){
          assert.notEqual(label,answerText(q,q.key),q.id)
          assert.notEqual(label,answerText(q,error.answer),q.id)
        }
        errors++
      }
    }
  }
  assert.equal(errors,166)
})
