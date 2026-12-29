import {test} from 'node:test'
import assert from 'node:assert/strict'
import {courses,findCourse} from '../../src/degree/catalog'
import {weeks} from '../../src/degree/editions'
import {papers} from '../../src/degree/papers'
import {begin,resume} from '../../src/degree/paper'
import {fresh,problemKey,workbookKey} from '../../src/degree/mark'
import {firstKey} from '../../src/degree/first'
import {copyKey,guideKey} from '../../src/degree/writing/record'
import {writing} from '../../src/degree/assignments'
import {type Entry,transferable} from '../../src/core/records'
import {courseRecord,courseAt,recordPath} from '../../src/degree/record/track'
import {nextStep,description,groupFor,assignmentLabel} from '../../src/degree/record/plan'
import {labKey} from '../../src/degree/labs/record'
import {investigations} from '../../src/degree/investigations'
import {dayAt} from '../../src/core/study'

const time=Date.UTC(2027,2,9,18)
function book(){
  const data=new Map<string,Entry>()
  return {
    entry<T>(key:string){return data.get(key) as Entry<T>|undefined},
    get<T>(key:string){return data.get(key)?.value as T|undefined},
    put(key:string,value:unknown){
      const entry={key,value,at:time,rev:String(data.size+1)}
      assert(transferable(entry),key)
      data.set(key,entry)
    }
  }
}
const physics=findCourse('physics1')!
const first=weeks.find(r=>r.course===physics.id&&r.id==='01')!
const empty={active:[],finished:[]}
const today=dayAt(time)

test('every course has a private record with actual subject totals and a public syllabus fallback',()=>{
  const rows=courses.map(c=>courseRecord(book(),c,empty,today))
  assert.equal(rows.length,34)
  assert.equal(rows.reduce((n,b)=>n+b.set.total,0),2107)
  assert.equal(rows.reduce((n,b)=>n+b.lab.total,0),546)
  assert.equal(rows.reduce((n,b)=>n+b.parts,0),136)
  for(const r of rows){
    assert.equal(r.rows.length,14)
    assert.equal(r.labs,4)
    assert.equal(r.checks.length,3)
    assert.equal(r.rows.filter(w=>groupFor(w,'lab')).length,4)
    assert.equal(r.rows.filter(w=>groupFor(w,'project')).length,2)
    assert.equal(r.rows.filter(w=>groupFor(w,'unfinished')).length,14)
    assert(!r.rows.some(w=>w.active||w.revisit))
    assert.equal(r.set.tried+r.set.first+r.written+r.ready+r.checked+r.reports,0)
    assert.equal(nextStep(r).path,'/courses/'+r.c.id+'/01')
    assert.equal(courseAt(r.c.term,r.c.id),r.c)
    assert.equal(recordPath(r.c.id),'/courses/'+r.c.id+'?view=record')
  }
  assert.equal(courseAt(1,'robotics').id,'calc2')
})
test('the current draft and first response cannot double-count a problem or change the first result',()=>{
  const db=book()
  const key=problemKey(first,0),notes=workbookKey(first.course,first.id,'notes')
  db.put(key,{...fresh,tries:2,first:'met',submitted:'−2.5',entry:'unsubmitted edit'})
  db.put(firstKey(key),{first:'miss',submitted:'+2.5'})
  db.put(problemKey(first,2),{...fresh,help:true})
  db.put(problemKey(first,3),{...fresh,tries:1,first:'guided',help:true,submitted:'−2.5',entry:'−2.5'})
  db.put(notes,'This is a private paragraph')
  const record=courseRecord(db,physics,empty,today)
  assert.equal(record.set.tried,2)
  assert.equal(record.set.first,0)
  assert.equal(record.set.missed,1)
  assert.equal(record.set.guided,1)
  assert.equal(record.set.revealed,1)
  assert.equal(record.written,1)
  assert.equal(record.rows.filter(w=>groupFor(w,'first')).length,1)
  assert.equal(record.rows.filter(w=>groupFor(w,'edit')).length,1)
  assert.equal(nextStep(record).path,'/courses/physics1/01#problem-1')
  const text=description(record)
  for(const v of ['private paragraph','unsubmitted edit','+2.5','−2.5'])assert(!text.includes(v))
  const other=courseRecord(db,findCourse('calc2')!,empty,today)
  assert.equal(other.written+other.set.tried,0)
})
test('revising a draft or self-checking it does not create a correct first answer',()=>{
  const db=book(),row=first
  const info={...writing.find(g=>g.course===row.course)!.items[0],row}
  db.put(copyKey(row),{text:'Before opening the criteria.',reviewed:false})
  db.put(workbookKey(row.course,row.id,'notes'),'Second version.')
  db.put(guideKey(info,0),{mark:'revise',evidence:'Private note'})
  db.put(guideKey(info,1),{mark:'shown',evidence:'Private value'})
  const record=courseRecord(db,physics,empty,today)
  assert.equal(record.flagged,1)
  assert.equal(record.revised,1)
  assert.equal(record.set.first+record.set.tried+record.lab.first,0)
  assert(groupFor(record.rows[0],'writing'))
  assert.equal(record.rows[0].report.checked,2)
  assert.equal(assignmentLabel(record.rows[0].report),'Revised draft · 1 point to revisit')
  assert.equal(nextStep(record).path,'/courses/physics1/01#assignment')
  assert(!description(record).includes('Private'))
})
test('a report, a forecast skipped at reveal and an investigation calculation remain distinct',()=>{
  const row=investigations.find(r=>r.course==='physics1'&&r.trials>0)!
  const db=book()
  db.put(labKey(row,'release1'),{text:''})
  db.put(labKey(row,'report'),'A private lab report')
  db.put(labKey(row,'q1'),{...fresh,tries:1,first:'met',entry:'100 mm',submitted:'100 mm'})
  const record=courseRecord(db,physics,empty,today)
  assert.equal(record.set.tried,0)
  assert.equal(record.lab.tried,1)
  assert.equal(record.lab.first,1)
  assert.equal(record.reports,1)
  const lab=record.rows.find(w=>w.row.id===row.week)!.lab!
  assert.equal(lab.forecasts,0)
  assert.equal(lab.released,1)
  assert(!description(record).includes('private lab'))
})
test('an active paper takes priority without exposing its responses or guessing scores',()=>{
  const p=papers.find(p=>p.current&&p.course==='physics1')!
  const exam=begin(p,'opencopy',true,time)
  exam.rows[0].entry='Personal response'
  exam.rows[0].notes='Do not publish'
  const log={active:[exam],finished:[]}
  const record=courseRecord(book(),physics,log,today)
  const output=description(record)
  assert.equal(nextStep(record).path,resume(exam))
  assert(!output.includes(exam.rows[0].entry)&&!output.includes(exam.rows[0].notes))
  assert.equal(record.finished.length,0)
  assert.equal(courseRecord(book(),findCourse('calc2')!,log,today).active.length,0)
})
