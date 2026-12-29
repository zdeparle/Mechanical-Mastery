import test from 'node:test'
import assert from 'node:assert/strict'
import {type Entry,transferable} from '../../src/core/records'
import {DAY,dayAt} from '../../src/core/study'
import {findCourse} from '../../src/degree/catalog'
import {weeks} from '../../src/degree/editions'
import {fresh,problemKey} from '../../src/degree/mark'
import {investigationFor,labKey,labUrl} from '../../src/degree/labs/record'
import {begin,sealedAt,type Script} from '../../src/degree/paper'
import {papers} from '../../src/degree/papers'
import {courseRecord} from '../../src/degree/record/track'
import {findings} from '../../src/degree/advising/findings'
import {choose} from '../../src/degree/advising/choose'
import {topics} from '../../src/degree/recall/queue'
import {anchorKey,startKey,trail,firstLook,slot,planReply} from '../../src/degree/recall/record'
import {pairedProblems} from '../../src/degree/connections/pairs'
import {questionKey} from '../../src/degree/connections/record'
import {readiness} from '../../src/degree/readiness'
import {entryKey} from '../../src/degree/entry/record'
import {checked,exact,wrong} from './goal'

const now=Date.UTC(2027,6,20,12)
const c=findCourse('controls')!
const lab=investigationFor(c.id,'09')!
const forecast=labUrl(lab)+'#forecast'
const week=(id:string)=>weeks.find(w=>w.course===c.id&&w.id===id)!
class Profile{
  data=new Map<string,Entry>()
  entry<T>(key:string){return this.data.get(key) as Entry<T>|undefined}
  get<T>(key:string){return this.entry<T>(key)?.value??undefined}
  put(key:string,value:unknown,at:number){
    const row={key,value,at,rev:'chronology-'+at}
    assert(transferable(row),key)
    this.data.set(key,row)
  }
  async plan(finished:Script[],goal?:string,active:Script[]=[]){
    const book=courseRecord(this,c,{finished,active},dayAt(now,0))
    return choose(book,await findings(this,book,goal),goal)
  }
}
async function sitting(id:string,at:number,issue?:{week:string,mark:'miss'|'blank'|'invalid'},current=true){
  const publication=papers.find(p=>p.course===c.id&&p.id===id&&p.current===current)!
  const exam=await publication.read()
  const draft=begin(publication,'chrono'+String(at),false,at-600000)
  let changed=false
  for(const [i,{task,week}] of exam.questions.entries()){
    const item=draft.rows[i]
    item.entry=exact(task)
    item.confidence='sure'
    if(week===issue?.week&&(!changed||issue.mark!=='miss')){
      item.entry=issue.mark==='miss'?wrong(task):issue.mark==='invalid'?'invalid':''
      changed=true
    }
  }
  if(issue)assert(changed)
  return sealedAt(draft,at)
}

test('an older lab forecast cannot displace feedback on a newer answer',async()=>{
  for(const id of ['09','11']){
    const db=new Profile()
    const row=week(id)
    db.put(labKey(lab,'staged'),true,now-91*DAY)
    db.put(labKey(lab,'forecast1'),'A first estimate',now-90*DAY)
    db.put(problemKey(row,0),checked((await row.read()).practice[0],false),now-2000)
    for(const goal of [undefined,id]){
      const plan=await db.plan([],goal)
      assert.equal(plan.signal?.source,'set')
      assert.equal(plan.signal.again?.path,'/courses/controls/'+id+'#problem-1')
    }
    if(id==='11')assert.equal((await db.plan([],'09')).primary.path,forecast)
    db.put(labKey(lab,'forecast1'),'An updated estimate',now-1000)
    assert.equal((await db.plan([])).primary.path,forecast)
    assert.equal((await db.plan([],'09')).primary.path,forecast)
    if(id==='11')assert.equal((await db.plan([],'11')).signal?.source,'set')
  }
})

test('a fresh paper competes on evidence time while a chosen week remains available',async()=>{
  const db=new Profile()
  db.put(labKey(lab,'forecast1'),'Earlier forecast',now-30*DAY)
  const recent=await sitting('final-a',now-10000,{week:'09',mark:'miss'})
  for(const goal of [undefined,'09']){
    const plan=await db.plan([recent],goal)
    assert.equal(plan.signal?.source,'exam')
    assert.equal(plan.primary.path,'/courses/controls/09')
    assert.equal(plan.alternate?.path,forecast)
  }
  assert.equal((await db.plan([recent],'11')).primary.path,'/courses/controls/11')
  db.put(labKey(lab,'forecast1'),'Revised forecast',now-5000)
  assert.equal((await db.plan([recent],'09')).primary.path,forecast)
  const pub=papers.find(p=>p.course===c.id&&p.current&&p.id==='mid-a')!
  const active=begin(pub,'chronotimer99',true,now-2000)
  const urgent=await db.plan([recent],'09',[active])
  assert(urgent.primary.path.includes('?paper='))
  assert.equal(urgent.alternate?.path,forecast)
})

test('a perfect midterm or final can lead past an old unchecked edit',async()=>{
  const db=new Profile()
  const key=problemKey(week('03'),1)
  db.put(key,{...fresh,entry:'0'},now-30*DAY)
  for(const [form,path] of [['mid-a','/courses/controls/08'],['final-a','/courses/controls/case-14']]){
    const paper=await sitting(form,now-10000)
    const plan=await db.plan([paper])
    assert.equal(plan.primary.path,path)
    assert.equal(plan.alternate?.path,'/courses/controls/03#problem-2')
    assert.equal((await db.plan([paper],'03')).primary.path,plan.alternate?.path)
  }
})

test('a new opening check stays actionable with an older draft on file',async()=>{
  const db=new Profile()
  const set=readiness.find(r=>r.course===c.id)!
  const item=(await set.read())[0]
  db.put(labKey(lab,'forecast1'),'A first estimate',now-60*DAY)
  db.put(entryKey(set,0,'initial','answer'),
    {entry:wrong(item.checks[0]),confidence:'sure',helped:false,skipped:false},now-5000)
  const advice=await db.plan([])
  assert.equal(advice.primary.path,item.repair.url)
  assert.equal(advice.alternate?.path,forecast)
  assert.equal((await db.plan([],'09')).primary.path,forecast)
})

test('a pinned week weighs newer evidence from that week, not unrelated progress',async()=>{
  const db=new Profile()
  const task=(await week('11').read()).practice[0]
  db.put(problemKey(week('11'),0),checked(task,false),now-3*DAY)
  const mid=await sitting('mid-b',now-2*DAY)
  const final=await sitting('final-a',now-DAY)
  assert.equal((await db.plan([mid],'11')).signal?.source,'set')
  const updated=await db.plan([mid,final],'11')
  assert(!updated.signal)
  assert(updated.others.some(f=>f.source==='set'))
  const other=week('03')
  db.put(problemKey(other,0),checked((await other.read()).practice[0],false),now-5000)
  assert.equal((await db.plan([mid,final],'11')).primary.path,'/courses/controls/11#problem-2')
  assert.equal((await db.plan([mid,final])).signal?.week,'03')
})

test('a newer exam result cannot be undone by checking the partner of an old miss',async()=>{
  const db=new Profile()
  const link=pairedProblems.find(p=>p.to===c.id&&p.from==='linear')!
  const data=await link.read()
  db.put(questionKey(link,1),checked(data.recall,false),now-3*DAY)
  const recent=await sitting('final-a',now-2*DAY)
  db.put(questionKey(link,2),checked(data.apply,true),now-DAY)
  for(const goal of [undefined,link.after])assert.equal((await db.plan([recent],goal)).signal,undefined)
})

test('an unanswered week on a retake never becomes a correction or a new error',async()=>{
  for(const current of [true,false]){
    const db=new Profile()
    const previous=await sitting('final-a',now-3*DAY,{week:'11',mark:'miss'},current)
    for(const mark of ['blank','invalid'] as const){
      const next=await sitting('final-b',now-DAY,{week:'11',mark})
      assert.equal((await db.plan([next],'11')).all.length,0)
      const result=await db.plan([previous,next],'11')
      assert.equal(result.signal?.at,previous.finished)
      assert.equal(result.signal?.label.includes('Earlier edition'),!current)
    }
    const correct=await sitting('final-b',now-DAY)
    assert.equal((await db.plan([previous,correct],'11')).all.length,0)
  }
})

test('a skipped second return keeps the earlier error with its original date',async()=>{
  const db=new Profile()
  const topic=topics.find(q=>q.row.course===c.id&&q.week==='11')!
  const anchor=(await topic.row.read()).practice[topic.anchor-1]
  db.put(anchorKey(topic),checked(anchor,true),now-15*DAY)
  db.put(startKey(topic),{from:now-15*DAY,wait:1,offset:0},now-15*DAY)
  const pair=(await topic.set.read()).find(q=>q.week===topic.week)!
  for(const [i,at] of [now-12*DAY,now-2*DAY].entries()){
    const round=trail(db,topic)[i],task=pair.checks[i]
    db.put(slot(round,'opened'),firstLook(round,0),at)
    db.put(slot(round,'answer'),planReply(task,{entry:i?'':wrong(task),skipped:!!i,helped:false,confidence:i?'':'sure'},0),at+100)
  }
  const missed=await db.plan([],'11')
  assert.equal(missed.signal?.source,'recall')
  assert.equal(missed.signal.at,now-12*DAY+100)
  assert(missed.signal.again?.path.endsWith('-a'))
  assert.equal(trail(db,topic).length,2)
  const corrected=await sitting('final-b',now-5*DAY)
  assert.equal((await db.plan([corrected],'11')).signal,undefined)
})
