import test from 'node:test'
import assert from 'node:assert/strict'
import {type Entry,transferable} from '../../src/core/records'
import {dayAt} from '../../src/core/study'
import {findCourse} from '../../src/degree/catalog'
import {investigations} from '../../src/degree/investigations'
import {labKey,labUrl} from '../../src/degree/labs/record'
import {publicCopy,viewAt} from '../../src/degree/labs/sequence'
import type {InvestigationEntry} from '../../src/degree/labs/types'
import {fresh} from '../../src/degree/mark'
import {courseRecord} from '../../src/degree/record/track'
import {nextStep} from '../../src/degree/record/plan'
import {findings} from '../../src/degree/advising/findings'
import {choose,goalSummary} from '../../src/degree/advising/choose'
import {checked,exact} from './goal'

const now=Date.UTC(2027,6,20,12)
class LabBook{
  records=new Map<string,Entry>()
  at=now-60000
  entry<T>(key:string){return this.records.get(key) as Entry<T>|undefined}
  get<T>(key:string){return this.entry<T>(key)?.value??undefined}
  put(key:string,value:unknown){
    const row={key,value,at:++this.at,rev:'lab-test-'+this.at}
    assert(transferable(row),key)
    this.records.set(key,row)
  }
}
function record(db:LabBook,lab:InvestigationEntry){
  return courseRecord(db,findCourse(lab.course)!,{active:[],finished:[]},dayAt(now,0))
}
async function expectPath(db:LabBook,lab:InvestigationEntry,hash:string){
  const path=labUrl(lab)+hash
  const before=JSON.stringify([...db.records])
  const book=record(db,lab)
  assert.equal(nextStep(book).path,path,'Course record · '+path)
  for(const week of [undefined,lab.week]){
    const advice=choose(book,await findings(db,book,week),week)
    assert.equal(advice.primary.path,path,(week?'Selected week':'Follow my work')+' · '+path)
    const text=goalSummary(book,advice)
    assert(text.includes(path)&&!text.includes('Private draft'),path)
  }
  assert.equal(JSON.stringify([...db.records]),before,'Planning must leave the lab records unchanged.')
}

test('a saved prediction stays editable until the reader opens the observations',async()=>{
  for(const lab of investigations){
    const db=new LabBook()
    db.put(labKey(lab,'prediction'),'Private draft of the initial prediction')
    // LabReader treats a direct question, forecast or model URL as opening the record.
    await expectPath(db,lab,'#prediction')
    assert.equal(db.get(labKey(lab,'staged')),undefined)
  }
})

test('every lab stage routes to an available question, a pending forecast or the report',async()=>{
  for(const lab of investigations){
    const data=publicCopy(lab,await lab.read())
    const db=new LabBook()
    db.put(labKey(lab,'prediction'),'Private draft before opening')
    db.put(labKey(lab,'staged'),true)
    const done=new Set<number>()
    for(let i=0;i<=lab.trials;i++){
      const view=viewAt(lab,data,i)
      assert.equal(view.trials.length,lab.trials)
      for(const q of view.problems){
        if(!q.task||done.has(q.n))continue
        await expectPath(db,lab,'#problem-'+q.n)
        const work=checked(q.task,true)
        db.put(labKey(lab,`q${q.n}`),q.guided?{...work,first:'guided'}:work)
        done.add(q.n)
      }
      if(!view.pending.length){
        assert(view.reportReady&&done.size===lab.tasks)
        await expectPath(db,lab,'#report')
        break
      }
      await expectPath(db,lab,'#forecast')
      const n=i===0?1:2
      db.put(labKey(lab,`forecast${n}`),'Private draft for trial '+n)
      await expectPath(db,lab,'#forecast')
      db.put(labKey(lab,`release${n}`),{text:'Private draft for trial '+n})
    }
  }
})

test('an earlier full record has no unopened trial and receives no invented release',async()=>{
  for(const lab of investigations.filter(l=>l.trials)){
    const db=new LabBook()
    db.put(labKey(lab,'opened'),true)
    db.put(labKey(lab,'prediction'),'Private draft saved by the earlier reader')
    const source=await lab.read()
    for(const [i,q] of source.tasks.entries()){
      await expectPath(db,lab,'#problem-'+(i+1))
      db.put(labKey(lab,`q${i+1}`),checked(q,true))
    }
    await expectPath(db,lab,'#report')
    db.put(labKey(lab,'report'),'Private draft after all questions')
    const book=record(db,lab)
    const saved=book.rows[Number(lab.week)-1].lab!
    assert.equal(saved.released,0)
    assert.equal(saved.forecasts,0)
    assert.equal(book.reports,1)
    assert(!nextStep(book).path.startsWith(labUrl(lab)),labUrl(lab))
    for(const goal of [undefined,lab.week]){
      const plan=choose(book,await findings(db,book,goal),goal)
      assert(!plan.primary.path.startsWith(labUrl(lab))&&!plan.primary.reason.includes('uncover'),labUrl(lab))
    }
  }
})

test('an out-of-order draft cannot point past the evidence currently visible',async()=>{
  const lab=investigations.find(l=>l.course==='calc2'&&l.week==='09')!
  const data=await lab.read()
  assert(!viewAt(lab,data,0).problems[0].task)
  const db=new LabBook()
  db.put(labKey(lab,'staged'),true)
  db.put(labKey(lab,'q1'),{...fresh,entry:exact(data.tasks[0])})
  await expectPath(db,lab,'#problem-2')
  db.put(labKey(lab,'q2'),checked(data.tasks[1],true))
  await expectPath(db,lab,'#forecast')
  db.put(labKey(lab,'release1'),{text:''})
  await expectPath(db,lab,'#problem-1')
})

test('a second trial cannot be resumed or counted as access to the first before it arrives',async()=>{
  const lab=investigations.find(l=>l.course==='linear'&&l.week==='14')!
  const data=await lab.read()
  assert.equal(lab.trials,2)
  const db=new LabBook()
  db.put(labKey(lab,'prediction'),'Private draft for the initial record')
  db.put(labKey(lab,'staged'),true)
  // The reader needs a contiguous sequence of releases, including on a second device.
  db.put(labKey(lab,'forecast2'),'Private draft for the second trial')
  await expectPath(db,lab,'#problem-1')
  db.put(labKey(lab,'q1'),checked(data.tasks[0],true))
  db.put(labKey(lab,'q2'),checked(data.tasks[1],true))
  db.put(labKey(lab,'release2'),{text:'Private draft for the second trial'})
  assert.equal(viewAt(lab,data,0).problems[2].task,undefined)
  await expectPath(db,lab,'#forecast')
  db.put(labKey(lab,'release1'),{text:''})
  await expectPath(db,lab,'#problem-3')
  const saved=record(db,lab).rows[13].lab!
  assert.equal(saved.released,2)
  assert.equal(saved.forecasts,1)
})

test('resume the most recent draft when a forecast and a calculation are both open',async()=>{
  const lab=investigations.find(l=>l.course==='controls'&&l.week==='09')!
  const data=await lab.read()
  const db=new LabBook()
  db.put(labKey(lab,'staged'),true)
  db.put(labKey(lab,'q1'),{...fresh,entry:exact(data.tasks[0])})
  db.put(labKey(lab,'forecast1'),'Private draft for the first trial')
  await expectPath(db,lab,'#forecast')
  db.put(labKey(lab,'q1'),{...fresh,entry:'0'})
  await expectPath(db,lab,'#problem-1')
})
