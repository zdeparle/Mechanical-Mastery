import assert from 'node:assert/strict'
import {test} from 'node:test'
import {type Entry,transferable} from '../../src/core/records'
import {courses,findCourse} from '../../src/degree/catalog'
import {papers} from '../../src/degree/papers'
import {begin,resume,pendingOrder} from '../../src/degree/paper'
import {weeks} from '../../src/degree/editions'
import {evaluate,fresh,problemKey,record} from '../../src/degree/mark'
import {caseFor,caseKey,caseUrl,blankStage} from '../../src/degree/cases/record'
import {investigationFor,labKey,labUrl} from '../../src/degree/labs/record'
import {nextStep,description} from '../../src/degree/record/plan'
import {courseRecord,type ExamLog} from '../../src/degree/record/track'
import {reviewPath,plan,anchorKey,startKey} from '../../src/degree/recall/record'
import {topics} from '../../src/degree/recall/queue'
import {dayAt} from '../../src/core/study'

const now=Date.UTC(2027,0,19,13)
const today=dayAt(now,0)
class Profile {
  private data=new Map<string,Entry>()
  entry<T>(key:string){return this.data.get(key) as Entry<T>|undefined}
  get<T>(key:string){return this.data.get(key)?.value as T|undefined}
  put(key:string,value:unknown,at=now){
    const row={key,value,at,rev:'study-'+(this.data.size+1)}
    assert(transferable(row),key)
    this.data.set(key,row)
  }
}
const log=(db:Profile,id:string,history:ExamLog={active:[],finished:[]})=>
  courseRecord(db,findCourse(id)!,history,today)

test('all 34 subjects follow a student who started with week 9, leaving the skipped weeks open',async()=>{
  for(const c of courses){
    const db=new Profile(),row=weeks.find(r=>r.course===c.id&&r.id==='09')!
    const p=(await row.read()).practice
    db.put(startKey(topics.find(t=>t.row===row)!),{from:now,offset:0,wait:1})
    for(const [i,q]of p.entries()){
      const entry=String(q.kind==='number'?q.value:q.correct)
      const response=record({...fresh,entry},evaluate(q,entry))
      assert.equal(response.first,'met',c.id)
      db.put(problemKey(row,i),response)
      const next=nextStep(log(db,c.id))
      assert.equal(next.path,'/courses/'+c.id+(i+1===p.length?'/10':'/09#problem-'+(i+2)),c.id)
    }
    const result=log(db,c.id)
    assert.equal(result.set.first,p.length)
    assert(!result.rows.slice(0,8).some(r=>r.active))
  }
})
test('a running deadline wins over more recent untimed work on every screen',()=>{
  const exams=papers.filter(r=>r.course==='physics1'&&r.current)
  const a=begin(exams.find(r=>r.id==='mid-a')!,'clock-a',true,now)
  const b=begin(exams.find(r=>r.id==='mid-b')!,'untimed',false,a.deadline-60000)
  const c=begin(exams.find(r=>r.id==='final-b')!,'clock-c',true,now+1000)
  const d=begin(exams.find(r=>r.id==='final-a')!,'untimed-d',false,now)
  const active=[d,b,c,a]
  const sorted=active.slice().sort(pendingOrder)
  assert.deepEqual(sorted,[a,c,b,d])
  const book=log(new Profile(),'physics1',{active,finished:[]})
  assert.deepEqual(book.active,sorted)
  assert.equal(nextStep(book).path,resume(a))
  assert.deepEqual(active,[d,b,c,a])
})
test('a saved forecast or plan is an active week even before the first numerical submission',()=>{
  const db=new Profile(),lab=investigationFor('physics1','02')!,pair=caseFor('calc3','07')!
  db.put(labKey(lab,'forecast1'),'Private proposed result')
  db.put(caseKey(pair,'plan'),'Private approach')
  for(const [subject,index,path]of [['physics1',1,labUrl(lab)+'#forecast'],['calc3',6,caseUrl(pair)+'#plan']] as const){
    const book=log(db,subject)
    assert(book.rows[index].active)
    assert.equal(nextStep(book).path,path)
    assert.equal(book.checked+book.lab.tried+book.set.tried,0)
    assert(!description(book).includes('Private'))
  }
  const stage=blankStage(pair.main)
  stage.entries[0]='15'
  db.put(caseKey(pair,'main'),stage,now+1)
  assert.equal(nextStep(log(db,'calc3')).path,caseUrl(pair)+'#main')
  db.put(labKey(lab,'release1'),{text:'Private proposed result'},now+2)
  assert(!log(db,'physics1').rows[1].lab?.pending)
})
test('a forecast remains saved while a more recent weekly set takes priority',async()=>{
  const db=new Profile(),lab=investigationFor('physics1','02')!
  const row=weeks.find(r=>r.course==='physics1'&&r.id==='06')!
  const first=(await row.read()).practice[0]
  db.put(labKey(lab,'forecast1'),'An initial forecast')
  const entry=String(first.kind==='number'?first.value:first.correct)
  db.put(startKey(topics.find(t=>t.row===row)!),{from:now,offset:0,wait:1})
  db.put(problemKey(row,0),record({...fresh,entry},evaluate(first,entry)),now+5000)
  const book=log(db,'physics1')
  assert.equal(nextStep(book).path,'/courses/physics1/06#problem-2')
  assert.equal(book.rows[1].lab?.pending?.path,labUrl(lab)+'#forecast')
  db.put(labKey(lab,'forecast1'),'A later forecast',now+7000)
  assert.equal(nextStep(log(db,'physics1')).path,labUrl(lab)+'#forecast')
})

test('a due return is reachable in the selected course even if three others came first',()=>{
  const db=new Profile(),ordered=['calc2','physics1','chemistry','controls']
  for(const [i,id] of ordered.entries()){
    const topic=topics.find(t=>t.set.course===id&&t.week==='01')!
    db.put(anchorKey(topic),{...fresh,reveal:true},now-40000+i)
    db.put(startKey(topic),{from:now-40000+i,offset:0,wait:0})
  }
  const mixed=plan(db,topics,today)
  assert.equal(mixed.ready.length,3)
  assert.equal(mixed.more[0].topic.set.course,'controls')
  const chosen=log(db,'controls')
  assert.equal(chosen.ready,1)
  assert.equal(nextStep(chosen).path,reviewPath('controls'))
  assert.equal(plan(db,topics.filter(t=>t.set.course==='controls'),today).ready.length,1)
})
