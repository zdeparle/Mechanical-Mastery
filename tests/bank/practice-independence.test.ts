import test from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,scenarioId,setupLabel,setupId,type Item} from '../../src/bank'
import {checkCard,newPractice} from '../../src/bank/checks'
import {assemble,canPreferRecheck,freshItem,quizPlan} from '../../src/core/sheets'
import {identity} from '../../src/core/study'
import {parseArchive} from '../../src/core/records'
import {answer,at} from '../recovery/examples'
import previous from './practice-first.json' with {type:'json'}

test('the dimensioned wrench cannot supply either accepted answer on the same sheet',async()=>{
  const skill='04-01',plan=quizPlan(skill)
  const original=await getItem(skill,'debug')
  for(const angle of ['30°','150°'])assert(grade(original,angle).correct)
  const sheet=await assemble(plan,[],'wrench',at(0))
  const [,{item:forward},{item:inverse}]=sheet.questions
  assert.equal(forward.figure?.kind,'wrench')
  if(forward.figure?.kind!=='wrench')throw Error('missing dimension')
  assert.equal(forward.figure.angle,30)
  assert.equal(canPreferRecheck(original,[],[forward]),false)
  assert(!grade(inverse,'30°').correct)
  for(const angle of ['60°','120°'])assert(grade(inverse,angle).correct)
  const repair=await assemble({...plan,kind:'repair',items:[
    {skill,slot:'apply'},{skill,slot:'debug',recheck:{seed:0,form:'A'}}
  ]},[],'paired',at(1))
  assert.notEqual(scenarioId(repair.questions[1].item),scenarioId(original))
  for(const form of ['A','B'] as const){
    const used=[]
    for(let i=0;i<20;i++){
      used.push(answer(await getItem(skill,'debug',i,form),i))
      used.push(answer(await getItem(skill,'apply',i,form),i))
    }
    for(let i=0;i<20;i++)for(const history of [[],used]){
      const first=await getItem(skill,'apply',i,form)
      const second=await freshItem({skill,slot:'debug',form},history,i,false,[first])
      const other=await getItem(skill,'debug',i,form)
      const swapped=await freshItem({skill,slot:'apply',form},history,i,false,[other])
      for(const [p,q] of [[first,second],[swapped,other]]){
        assert.equal(p.figure?.kind,'wrench')
        if(p.figure?.kind!=='wrench')throw Error('missing dimension')
        assert.equal(grade(q,String(p.figure.angle)).correct,false)
      }
    }
  }
})

test('sensor and tank follow-ups use the current interval and the observed direction',async()=>{
  const readings=previous.filter(row=>['07-04-apply','10-02-exit'].includes(row.q.id))
  assert.equal(readings.length,4)
  for(const {q} of readings){
    const item=await getItem(q.skill,q.slot as Item['slot'],q.seed,q.form as 'A'|'B')
    const b=q.form==='B'
    if(q.id==='07-04-apply'){
      assert(grade(item,b?'3.6 s':'2.4 s').correct)
      assert.match(grade(item,b?'1.8 s':'1.2 s').feedback,b?/down to 25%/:/down to 20%/)
      assert.match(grade(item,b?'2.4 s':'3 s').feedback,/bench rate/)
    }else{
      assert(grade(item,b?'22 L/min':'47 L/min').correct)
      assert.match(grade(item,b?'46 L/min':'11 L/min').feedback,b?/level rises.*less than/:/level falls.*more than/)
    }
  }
})

test('the air bearing separates motor thrust from both the net force and its northward part',async()=>{
  const variants=previous.filter(row=>row.q.id==='03-02-exit')
  assert.equal(variants.length,2)
  for(const {q} of variants){
    const item=await getItem(q.skill,'exit',q.seed,q.form as 'A'|'B')
    const [thrust,net,north]=q.form==='A'?[18,20,16]:[84,78,72]
    assert(grade(item,thrust+' N').correct)
    for(const [value,expected] of [[net,/magnitude of the net force/],[north,/net northward component/]] as const){
      const mark=grade(item,value+' N')
      assert(!mark.correct)
      assert.match(mark.feedback,expected)
    }
  }
})

test('an issued recheck retains its original explanation, grade and title when the practice decision changes',async()=>{
  const forms=new Set<string>()
  for(const row of previous){
    const q=row.q as Item
    forms.add(q.id+'/'+q.form)
    const now=await getItem(q.skill,q.slot,q.seed,q.form)
    assert(newPractice(now.id))
    assert.equal(now.revision,2)
    assert.equal(q.revision,undefined)
    assert.notEqual(now.stem,q.stem)
    assert.notEqual(now.solution,q.solution)
    assert.notEqual(scenarioId(now),scenarioId(q))
    assert.notEqual(identity(now),identity(q))
    assert.equal(setupId(now),setupId(q))
    assert.notEqual(setupLabel(now),row.title)
    assert.equal(checkCard(q)?.[3],row.purpose)
    for(const [n,item] of [q,now].entries()){
      const reply=answer(item,n)
      const entries=[{key:'answer:'+reply.id,at:reply.at,rev:'paper',value:reply}]
      const archived=parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries}))[0].value as typeof reply
      assert.deepEqual(archived.item,JSON.parse(JSON.stringify(item)))
      assert.equal(setupLabel(archived.item),n?setupLabel(now):row.title)
      assert(grade(archived.item,archived.answer).correct)
      for(const mistake of item.errors)assert.equal(grade(archived.item,mistake.answer).feedback,mistake.clue)
    }
  }
  assert.equal(forms.size,18)
})

test('the reach-limited end mill uses the machining reference',async()=>{
  const q=await getItem('12-03','exit',2,'A')
  assert.match(q.source,/Helical_Machining_Guidebook/)
})
