import assert from 'node:assert/strict'
import test from 'node:test'
import {answerText,getItem,scenarioId,setupId,type Form,type Item} from '../../src/bank'
import {skills} from '../../src/course/catalog'
import {answer,at,record} from '../recovery/examples'
import {reportGuide} from '../../src/core/report'
import {assemble,chapterPlan,diagnosticQuestion,finish,freshItem,nextProbe,response,score} from '../../src/core/sheets'
import {summary,withPrior,type Attempt} from '../../src/core/study'
import {casebook} from '../../src/recovery'
import {sameResponse} from '../../src/core/exposure'
import {compareSubmission} from '../../src/core/attemptComparison'

test('a known answer on a new assessment prompt keeps its full mark without supplying fresh evidence',async t=>{
  const totals:number[]=[]
  let pairs=0
  for(const slot of ['diagnostic','test1','test2','exam'] as const){
    const affected=new Set<string>()
    for(const {id} of skills){
      const forms:Form[]=slot==='exam'?[Number(id.at(-1))%2?'A':'B']:['A','B']
      const seen=new Set<string>(),readings=new Map<string,Item>()
      for(const form of forms)for(let seed=0;seed<20;seed++){
        const q=await getItem(id,slot,seed,form)
        if(q.kind==='design'||seen.has(scenarioId(q)))continue
        seen.add(scenarioId(q))
        // Check displayed labels, not randomized choice IDs. A second setup
        // may legitimately produce the same number for a different decision.
        const key=setupId(q)+'/'+answerText(q,q.key)
        const earlier=readings.get(key)
        if(!earlier){readings.set(key,q);continue}
        assert.ok(sameResponse(q,earlier),q.id)
        const opened=answer(earlier,0,{reveal:true})
        const current=answer(q,1,{prior:'setup'})
        assert.equal(withPrior(current,[opened]).prior,'question')
        assert.equal(current.grade.score,1)
        const book=record([opened,current])
        assert.equal(book[id].firsts.length,0,q.id)
        assert.equal(book[id].eligible.length,0,q.id)
        if(slot==='diagnostic')assert.equal(reportGuide([current],book).showed.length,0)
        affected.add(q.id)
        pairs++
      }
    }
    totals.push(affected.size)
  }
  assert.deepEqual(totals,[23,5,3,33])
  t.diagnostic(pairs+' cases across '+totals.reduce((x,y)=>x+y)+' protected families')
})

test('a third handwheel test prefers a new result and a previously issued paper still earns its points',async()=>{
  const plan=chapterPlan('04','A'),history:Attempt[]=[]
  const first=await assemble(plan,[],'old-paper',at(0))
  const older=first.questions[0].item
  assert.equal(older.key,'24')
  // Two solutions have already appeared before the next issue.
  for(let n=0;n<2;n++){
    const item=await getItem('04-01','test1',n)
    history.push(answer(item,n,{reveal:true}))
  }
  const third=await assemble(plan,history,'new-paper',at(2))
  assert.equal(third.questions[0].item.key,'35')
  assert.equal(third.questions[0].item.form,'A')
  const repeated=await getItem('04-01','test1',2)
  assert.notEqual(scenarioId(older),scenarioId(repeated))
  assert.equal(repeated.key,older.key)
  first.questions[0]={...response(repeated),answer:'24 N·m'}
  first.questions[5].answer=first.questions[5].item.key
  const scored=finish(first,'retake',at(3))
  const before=JSON.stringify(scored)
  const all=record([...history,...scored.rows])
  assert.deepEqual(all['04-01'].families,['04-01-test2'])
  assert.equal(all['04-01'].state,'In progress')
  assert.equal(score(scored.rows).points,2)
  assert.equal(JSON.stringify(scored),before)
})

test('a familiar diagnostic cannot steer an adaptive branch or displace an available unseen probe',async()=>{
  const skill='05-04'
  const old=await getItem(skill,'diagnostic',0)
  const revised=await getItem(skill,'diagnostic',3,'B')
  assert.notEqual(revised.key,old.key)
  assert.equal(answerText(revised,revised.key),answerText(old,old.key))
  const history=[answer(old,0,{reveal:true})]
  const wrong={...response(revised),answer:revised.errors[0].answer}
  assert.ok(revised.prerequisites.includes(nextProbe([wrong])!))
  assert.ok(!revised.prerequisites.includes(nextProbe([wrong],history)!))
  const right=withPrior(answer(revised,2),history)
  const report=reportGuide([right],record([...history,right]))
  assert.deepEqual(report.excluded,[right])
  assert.equal(report.showed.length,0)
  // Deplete the camera optimization question with both original explanations.
  const used=[answer(await getItem('02-04','diagnostic',0),0,{reveal:true}),
    answer(await getItem('02-04','diagnostic',1),1,{reveal:true})]
  const fallback=await freshItem({skill:'02-04',slot:'diagnostic'},used,2)
  assert.equal(withPrior(answer(fallback,2),used).prior,'question')
  // Give the other skills more visits so the depleted one comes first.
  const all:Attempt[]=[...used]
  for(const {id} of skills)if(id!=='02-04'){
    const item=await getItem(id,'diagnostic')
    for(let n=0;n<3;n++)all.push(answer(item,n,{unsure:true}))
  }
  assert.equal(nextProbe([],all),'02-04')
  assert.notEqual((await diagnosticQuestion([],all))?.skill,'02-04')
})

test('a retake already open at the earlier hand-in does not count as recovery after feedback',async()=>{
  const plan=chapterPlan('06','A'),one=await assemble(plan,[],'first',at(0))
  one.questions[0].answer=one.questions[0].item.errors[0].answer
  const before=finish(one,'first',at(2))
  const two=await assemble(plan,before.rows,'second',at(1))
  two.questions[0].answer=two.questions[0].item.key
  const after=finish(two,'second',at(3))
  const book=record([...before.rows,...after.rows])
  assert.equal(score(after.rows).correct,1)
  assert.equal(compareSubmission(after,[before],book)?.counts.recovered,0)
  assert.equal(book['06-01'].repair?.id,before.rows[0].id)
  assert.equal(casebook(book)[0].status,'open')
  assert.equal(summary(book).recovered,0)
  const newer=await assemble(plan,before.rows,'opened-after-feedback',at(3))
  newer.questions[0].answer=newer.questions[0].item.key
  const sent=finish(newer,'later',at(4))
  const updated=record([...before.rows,...sent.rows])
  assert.equal(compareSubmission(sent,[before],updated)?.counts.recovered,1)
  assert.equal(casebook(updated)[0].status,'checked')
  assert.equal(summary(updated).recovered,1)
})
