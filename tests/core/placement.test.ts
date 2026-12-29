import test from 'node:test'
import {strict as assert} from 'node:assert'
import {assemble,diagnosticQuestion,examPlan,finish,nextProbe,placementPlan,response,chapterPlan,secondsLeft} from '../../src/core/sheets'
import {dayAt,evidenceFor,type Attempt,DAY} from '../../src/core/study'
import {dayPlan} from '../../src/core/daily'
import {reportGuide} from '../../src/core/report'
import {getItem,grade,scenarioId,setupId,setupIds} from '../../src/bank'
import {familiarOnly,testOption,reviewLabel} from '../../src/core/transfer'
import {skills} from '../../src/course/catalog'

const start=Date.UTC(2026,0,12,17)
const clock=(days=0)=>({now:()=>start+DAY*days,day:dayAt})
test('a series of strong placements reaches all 48 skills without implying mastery',async()=>{
  const history:Attempt[]=[]
  for(let i=0;i<4;i++){
    const s=await assemble(placementPlan(),history,'probe-'+i,start+i*DAY)
    for(let j=0;j<12;j++){
      const active=s.questions.at(-1)!
      active.answer=active.item.key
      const next=await diagnosticQuestion(s.questions,history)
      if(!next)break
      s.questions.push(response(next))
    }
    assert.equal(s.questions.length,12)
    assert.equal(new Set(s.questions.map(q=>q.item.skill.slice(0,2))).size,12)
    const result=finish(s,'check-'+i,s.started+1000)
    history.push(...result.rows)
    const book=evidenceFor(history,[],clock(i+1))
    const guidance=reportGuide(result.rows,book)
    assert.equal(guidance.showed.length,12)
    assert.equal(guidance.unsampled.length,36)
    assert(!Object.values(book).some(e=>e.independent!==undefined))
    const last={id:s.questions.at(-1)!.item.skill,route:'/session/'+s.id,name:s.title,minutes:5,detail:''}
    for(const duration of [5,15,30]){
      const planned=dayPlan(book,duration,'refresh',last,true,result).find(t=>t.kind==='trial')!
      assert.equal(planned.skills[0],guidance.step.id)
      assert.equal(planned.why,guidance.why)
    }
    if(!i){
      assert.equal(guidance.step.id,'06-04')
      const id=(mode:'build'|'foundations'|'refresh',route=last.route)=>
        dayPlan(book,15,mode,{...last,id:route.startsWith('/lab/')?'08-03':last.id,route},true,result).find(t=>t.kind==='trial')!.skills[0]
      assert.equal(id('build'),'06-03')
      assert.equal(id('foundations'),'01-01')
      assert.equal(id('refresh','/lab/08-03'),'08-03')
      assert.equal(id('refresh','/session/other'),'01-01')
    }
  }
  assert.equal(new Set(history.map(a=>a.item.skill)).size,48)
})

test('a scored miss checks a listed prerequisite and a previously revealed probe cannot place a learner',async()=>{
  const a=await getItem('06-03','diagnostic')
  const q=response(a)
  q.answer=a.errors[0].answer
  assert(q.item.prerequisites.includes(nextProbe([q])!))
  const submitted=await assemble(placementPlan(),[],'first',start)
  const exposed={...finish(submitted,'day',start+10).rows[0],id:'earlier',question:'omitted',reveal:true}
  submitted.questions[0].answer=submitted.questions[0].item.key
  const rows=finish(submitted,'day',start+20).rows
  const review=reportGuide(rows,evidenceFor([exposed,...rows],[],clock(1)))
  assert.equal(review.excluded.length,1)
  assert(!review.showed.length)
  assert.match(review.why,/no new placement evidence/)
  assert.notEqual((await diagnosticQuestion([],[exposed]))!.skill,exposed.item.skill)
})

test('a skipped item and its opened solution count as a single issuance on both cumulative forms',async()=>{
  for(const form of ['A','B'] as const){
    const s=await assemble(examPlan(form),[],'first',start)
    const {rows}=finish(s,'one',start+100)
    const opened=rows.map(a=>({...a,id:a.id+'-opened',reveal:true,at:a.at+10}))
    const second=await assemble(examPlan(form),[...rows,...opened],'again',start+DAY)
    for(const [j,q] of second.questions.entries()){
      const old=rows[j].item
      assert.notEqual(scenarioId(q.item),scenarioId(old))
      assert.equal(q.item.seed,1,old.id)
      const alternate=await getItem(old.skill,'exam',1,form)
      assert.equal(setupId(q.item),setupId(alternate))
    }
  }
})

test('future-dated evidence stays available for recovery and cannot grant early credit or extra exam time',async()=>{
  const id='06-03'
  const make=async(slot:'concept'|'apply'|'transfer',day:number)=>{
    const item=await getItem(id,slot),at=start+day*DAY
    return {id:slot,question:slot,session:'s'+day,activity:'lesson',day:dayAt(at),at,item,answer:item.key,
      confidence:'sure',grade:grade(item,item.key),try:1,hints:0,reveal:false} as Attempt
  }
  const saved=await Promise.all([make('concept',0),make('apply',0),make('transfer',8)])
  const at=(day:number)=>evidenceFor(saved,[],clock(day))[id]
  assert.equal(at(-1).state,'New')
  assert.equal(at(-1).future.length,3)
  assert.equal(at(1).state,'Independent')
  assert.equal(at(1).future[0].id,'transfer')
  assert(at(1).due)
  assert.equal(at(8).state,'Retained')
  const paper=await assemble(chapterPlan('06','B',true),[],'test',start)
  assert.equal(secondsLeft(paper,start-3600000),1200)
  const report=finish(paper,'now',start-DAY)
  assert.equal(report.at,start)
  assert.equal(report.seconds,0)
})

test('exhausted practice suggests only an unused test setup and keeps the retention criterion intact',async()=>{
  for(const {id} of skills){
    const book=evidenceFor([])
    const e=book[id]
    e.needsApplication=true
    assert(!familiarOnly(e))
    const seen=async(slot:'mixed'|'debug'|'exit'|'apply'|'transfer'|'test1'|'test2'|'exam',n=0,form:'A'|'B'='A')=>{
      const item=await getItem(id,slot,n,form)
      e.setups.push(setupId(item))
      e.rows.push({item,reveal:true,grade:{status:'unanswered'}} as Attempt)
    }
    const practice=['mixed','debug','exit','apply','transfer'] as const
    for(const slot of practice)for(const n of [0,1])await seen(slot,n)
    // A few ordinary applications first appear beyond the opening pair.
    // Their availability must suppress the referral to reserved tests.
    for(const slot of practice){
      const remaining=()=>setupIds(id,slot).some(k=>!e.setups.includes(k))
      if(!remaining())continue
      assert(!familiarOnly(e))
      assert.equal(testOption(e),undefined)
      for(let seed=2;seed<20&&remaining();seed++)await seen(slot,seed)
      assert(!remaining(),id+' '+slot)
    }
    assert(familiarOnly(e))
    assert.equal(reviewLabel(e),'Familiar practice')
    assert.equal(testOption(e)?.href,'/test/'+id.slice(0,2)+'?form=A')
    for(const slot of ['test1','test2'] as const)await seen(slot)
    assert.equal(testOption(e)?.href,'/test/'+id.slice(0,2)+'?form=B')
    for(const slot of ['test1','test2'] as const)await seen(slot,0,'B')
    assert.match(testOption(e)!.href,/^\/exam\?form=[AB]$/)
    for(const n of [0,1])await seen('exam',n)
    assert.equal(testOption(e),undefined)
    assert.equal(e.retained,undefined)
  }
})

test('a wall-clock rollback cannot refill a running timer, including when it comes back from a different tab',async()=>{
  const {makeTestClock}=await import('../../src/core/testTime')
  const tick=makeTestClock()
  const s=await assemble(chapterPlan('06','A',true),[],'timed',start)
  assert.equal(tick(s,start,0),start)
  assert.equal(tick(s,start+5000,5000),start+5000)
  assert.equal(tick(s,start-3600000,11000),start+11000)
  assert.equal(tick(s,start+500000,12000),start+500000)
  const reopened={...s,observed:start+510000}
  assert.equal(secondsLeft(reopened,start-100000),690)
  assert.equal(finish(reopened,'time',start-DAY).seconds,510)
  assert.equal(tick(reopened,start,15000),start+510000)
  assert.equal(tick(reopened,start,709000),s.deadline)
})

test('late placement responses never overwrite an answer edited during a chapter load',async()=>{
  const {edit,probe,startSheet,openSheet}=await import('../../src/core/cards')
  const sheet=await startSheet(placementPlan())
  edit(sheet,{answer:sheet.questions[0].item.key})
  const before=openSheet(sheet.id)!
  const next=probe(before)
  edit(before,{answer:'',notes:'I need the encoder interval first.'})
  assert.equal(await next,false)
  const current=openSheet(sheet.id)!
  assert.equal(current.questions.length,1)
  assert.equal(current.questions[0].answer,'')
  assert.match(current.questions[0].notes,/encoder/)
  assert.equal(await probe(before),false)
  assert(await probe(current))
  assert.equal(openSheet(sheet.id)!.questions.length,2)
  assert.match(openSheet(sheet.id)!.questions[0].notes,/encoder/)
})

test('a clock rollback cannot make a previously opened solution independent evidence',async()=>{
  const {withPrior,progress}=await import('../../src/core/study')
  const {mixPlan}=await import('../../src/core/sheets')
  const id='06-03'
  const plan=mixPlan(evidenceFor([]),15,[id])
  const work=await assemble(plan,[],'clock-guard',start)
  for(const q of work.questions)q.answer=q.item.key
  const answers=finish(work,'today',start+1000).rows
  const shown=answers.map(r=>({...r,id:r.id+'-open',question:r.question+'-copy',
    reveal:true,at:start+2*DAY,day:dayAt(start+2*DAY)}))
  const earlier=answers.map(r=>withPrior(r,shown))
  assert(earlier.every(a=>a.prior==='question'))
  for(const day of [1,3]){
    const e=progress(id,[...earlier,...shown],[],clock(day))
    assert.equal(e.firsts.length,0)
    assert(!e.independent)
  }
  assert.equal(progress(id,[...answers,...shown],[],clock(3)).state,'Independent')
})
