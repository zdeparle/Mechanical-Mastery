import assert from 'node:assert/strict'
import {test} from 'node:test'
import {weeks} from '../../src/degree/editions'
import {courses,findCourse} from '../../src/degree/catalog'
import {tutorials} from '../../src/degree/tutorials'
import {displayed} from '../../src/degree/choices'
import type {Evidence} from '../../src/degree/tutorial/schema'
import {guidedAt,exampleProgress,stopKey,byLesson} from '../../src/degree/tutorial/record'
import {studyProgress} from '../../src/degree/StudyRecord'
import {courseRecord} from '../../src/degree/record/track'
import {nextStep,description} from '../../src/degree/record/plan'
import {handInRecord,newer,parseArchive,transferable,type Entry} from '../../src/core/records'
import {synchronize,validateBatch,type Journal} from '../../server/sync'

test('guide keys point to actual worked steps in the corresponding lesson',()=>{
  for(const c of courses.filter(c=>c.term<=5))assert(tutorials.some(pub=>pub.course===c.id),c.id)
  assert.equal(byLesson.size,14*tutorials.length)
  assert(tutorials.every(pub=>courses.some(c=>pub.course===c.id)))
  const slots=new Set<string>()
  for(const item of byLesson.values())for(const side of ['start','pause'] as const){
    for(const kind of ['draft','response'] as const){
      const key=stopKey(item,side,kind)
      assert(!slots.has(key),key)
      slots.add(key)
      assert.equal(handInRecord(key),kind==='response')
      assert(transferable({key,rev:'review',at:1,value:kind==='draft'?0:{choice:null}}))
    }
  }
})

for(const pub of tutorials)test(pub.course+' · each pause has a checked answer and precedes the remaining steps',async()=>{
  const examples=await pub.read()
  const reference:Evidence[]=(await import('./proof/'+pub.course+'.ts')).default
  assert.equal(examples.length,14)
  assert.equal(reference.length,14)
  const prompts=new Set<string>()
  for(const [i,ex] of examples.entries()){
    const path=pub.course+'/'+ex.week
    const proof=reference[i]
    const row=weeks.find(w=>w.id===ex.week&&w.course===pub.course)!
    const unit=await row.read()
    const worked=unit.worked[ex.example-1]
    assert.equal(ex.week,String(i+1).padStart(2,'0'),path)
    assert.equal(proof.week,ex.week,path)
    assert.equal(guidedAt(pub.course,ex.week)?.example,ex.example,path)
    assert(worked&&Number.isInteger(ex.after)&&ex.after>0&&ex.after<worked.steps.length,path)
    assert(proof.why.trim().length>=20,path)
    for(const [value,expected,margin] of proof.quantities??[]){
      const tolerance=margin??1e-8*Math.max(1,Math.abs(expected))
      assert([value,expected,tolerance].every(Number.isFinite)&&tolerance>=0,path)
      assert(Math.abs(value-expected)<=tolerance,path+' expected '+expected+' got '+value)
    }
    for(const phase of ['start','pause'] as const){
      const q=ex[phase]
      assert(!prompts.has(q.prompt),path+' reused prompt')
      prompts.add(q.prompt)
      assert.equal(q.options.length,3)
      assert.equal(new Set(q.options.map(v=>v.text)).size,3)
      assert(q.options.every(o=>o.feedback.trim()&&o.text.trim()))
      assert.equal(q.correct,proof[phase],path+'/'+phase)
      const order=displayed(q)
      assert.deepEqual(order,displayed(q))
      assert.deepEqual(order.map(x=>x.index).sort(),[0,1,2])
      assert(order.some(({option,index})=>index===q.correct&&option===q.options[proof[phase]]))
    }
  }
})

const item=guidedAt('calc2','01')!
const key=stopKey(item,'start','response'),draft=stopKey(item,'start','draft')
const make=(key:string,value:unknown,at=2,rev='id'):Entry=>({key,value,at,rev})
test('a checked choice or explicit skip survives replacements, export and account reconciliation',()=>{
  const original=make(key,{choice:0})
  const duplicate=make(key,{choice:1},3,'retry')
  const skip=make(stopKey(item,'pause','response'),{choice:null})
  const records=[make(draft,0),original,skip]
  assert(records.every(transferable))
  assert(!newer(duplicate,original))
  assert(newer(make(draft,2,3,'edit'),records[0]))
  for(const bad of [null,false,2,{},[],{choice:-1},{choice:3},{choice:'2'},{choice:1,hint:false},{choice:2,credit:true}]){
    assert(!transferable(make(key,bad)),JSON.stringify(bad))
  }
  for(const bad of [false,3,1.5,{choice:2},'1'])assert(!transferable(make(draft,bad)))
  for(const malformed of [key.replace('start','check'),key.replace(':01:',':15:'),key.replace(item.edition,'abcd')]){
    assert(!transferable(make(malformed,{choice:1})))
  }
  const journal:Journal={id:'learner',revision:0,entries:[]}
  const sync=(changes:Entry[])=>synchronize(journal,validateBatch({account:'learner',changes,cursor:0}))
  assert(sync(records).changed)
  assert(!sync([duplicate]).changed)
  assert.deepEqual(journal.entries.find(e=>e.entry.key===key)?.entry,original)
  const raw=JSON.stringify({app:'mechanical-mastery',schema:2,entries:records})
  assert.deepEqual(parseArchive(raw),records)
  assert.throws(()=>parseArchive(raw.replace('"choice":0','"choice":3')))
})

test('a second decision arriving before the first reveals no progress or credit',()=>{
  const records=new Map<string,Entry>()
  const db={
    entry<T>(key:string){return records.get(key) as Entry<T>|undefined},
    get<T>(key:string){return records.get(key)?.value as T|undefined}
  }
  const record=()=>courseRecord(db,findCourse('calc2')!,{active:[],finished:[]},0)
  const later=stopKey(item,'pause','response')
  records.set(later,make(later,{choice:null},4))
  assert.deepEqual(exampleProgress(db,item),{tried:0,skipped:0,at:-1,pending:false})
  assert.deepEqual(studyProgress(db),[])
  assert(!record().rows[0].active)
  records.set(draft,make(draft,0))
  assert.equal(studyProgress(db)[0].back,'/courses/calc2/01#guide-4')
  assert.equal(nextStep(record()).path,'/courses/calc2/01#guide-4')
  assert(exampleProgress(db,item).pending)
  assert.equal(record().passedOver,0)
  records.set(key,make(key,{choice:0},3))
  records.set(draft,make(draft,1,8))
  assert.deepEqual(exampleProgress(db,item),{tried:1,skipped:1,at:4,pending:false})
  const final=record()
  assert.equal(final.decisions,1)
  assert.equal(final.passedOver,1)
  assert.equal(final.set.tried+final.set.first+final.set.guided+final.ready,0)
  assert(final.rows[0].active)
  assert(!final.rows[0].revisit)
  assert.equal(studyProgress(db)[0].tried,0)
  assert.match(description(final),/Guided example · 1 tried, 1 skipped/)
  assert.doesNotMatch(description(final),/Weight time|choice|counter reading/)
  assert.equal(guidedAt('calc2','00'),undefined)
})
