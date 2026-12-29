import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DAY,dayAt} from '../../src/core/study'
import {handInRecord,newer,parseArchive,transferable,type Entry} from '../../src/core/records'
import {synchronize,validateBatch,type Journal} from '../../server/sync'
import {fresh} from '../../src/degree/mark'
import {topics} from '../../src/degree/recall/queue'
import {anchorKey,early,elapsed,firstLook,startKey,studyStart,plan,planReply,roundId,slot,trail,
  type Answer,type Topic} from '../../src/degree/recall/record'

const start=Date.parse('2027-03-12T12:00:00Z')
const day=dayAt(start)
const topic=topics.find(t=>t.set.course==='calc2'&&t.week==='01')!
const id={topic,variant:'a' as const}
const next={topic,variant:'b' as const}
const correct={entry:'2283 mJ',confidence:'sure' as const,helped:false,skipped:false}
const reply:Answer={...correct,offset:0,wait:7}
const met={...fresh,entry:'3.957',submitted:'3.957',tries:1,first:'met'}
function make(key:string,value:unknown,at=start,rev='test'):Entry{
  return {key,value,at,rev}
}
function memory(){
  const book=new Map<string,Entry>()
  return {
    entry<T>(key:string){return book.get(key) as Entry<T>|undefined},
    save(key:string,value:unknown,at=start){
      const e=make(key,value,at)
      assert(transferable(e),key)
      book.set(key,e)
    }
  }
}

test('the schedule is profile-specific and requires an actual checked response or an opened solution',()=>{
  const db=memory()
  for(const draft of [fresh,{...fresh,entry:'1'},{...fresh,help:true}]){
    db.save(anchorKey(topic),draft)
    assert.deepEqual(trail(db,topic),[])
  }
  for(const ready of [{...fresh,reveal:true},{...met,first:'guided'},{...met,first:'miss'}]){
    db.save(anchorKey(topic),ready)
    assert.equal(plan(db,[topic],day).ready.length,1)
  }
  db.save(anchorKey(topic),met)
  assert.equal(plan(db,[topic],day).waiting.length,1)
  assert.equal(plan(db,[topic],day+1).ready.length,1)
  assert.deepEqual(plan(memory(),topics,day).ready,[])
  const copy:Topic={...topic,row:{...topic.row,former:{[topic.anchor]:['9ea06182daaf']}}}
  const db2=memory()
  db2.save(anchorKey(copy).replace(/.{12}$/,'9ea06182daaf'),met)
  assert.equal(trail(db2,copy).length,1)
  assert.equal(db2.entry(anchorKey(topic)),undefined)
})

test('opening a problem freezes the date even if an old lesson is edited or a draft is resumed days later',()=>{
  const db=memory()
  db.save(anchorKey(topic),met)
  const r=trail(db,topic)[0]
  db.save(slot(id,'opened'),firstLook(r,0),start+500)
  db.save(anchorKey(topic),met,start+9*DAY)
  const now=plan(db,[topic],day+10)
  assert.equal(now.ready.length,1)
  assert.equal(now.history.length,0)
  assert(early(now.ready[0]))
  assert.equal(now.ready[0].from,start)
  db.save(slot(id,'answer'),reply,start+10*DAY)
  const scheduled=plan(db,[topic],dayAt(start+10*DAY,0)+6)
  assert.equal(scheduled.waiting[0].due,dayAt(start,0)+17)
  assert.equal(scheduled.history.length,1)
  assert.equal(scheduled.ready.length,0)
  assert.equal(plan(db,[topic],dayAt(start,0)+17).ready[0].variant,'b')
  db.save(slot(next,'opened'),firstLook(scheduled.waiting[0],0),start+17*DAY)
  db.save(slot(next,'answer'),{...reply,entry:'1'},start+17*DAY+100)
  assert.equal(plan(db,[topic],day+40).history.length,2)
  assert.equal(plan(db,[topic],day+40).ready.length,0)
})

test('only a correct answer without a hint or uncertainty schedules the longer interval',async()=>{
  const task=(await topic.set.read())[0].checks[0]
  assert.equal(planReply(task,correct,60).wait,7)
  for(const r of [{...correct,helped:true},{...correct,confidence:'unsure' as const},
    {...correct,entry:'3 J'},{...correct,entry:'1 N'},{...correct,skipped:true}]){
    assert.equal(planReply(task,r,-60).wait,1)
  }
})

test('an answer and a hint arriving from another device can only shorten the next interval',()=>{
  const db=memory()
  db.save(anchorKey(topic),met)
  db.save(slot(id,'answer'),reply,start+DAY)
  assert.equal(trail(db,topic).length,1)
  assert.equal(trail(db,topic)[0].answer,undefined)
  db.save(slot(id,'opened'),firstLook(trail(db,topic)[0],0),start+DAY-1000)
  db.save(slot(id,'hint'),true,start+DAY+12)
  assert.equal(trail(db,topic)[1].due,dayAt(start,0)+8)
  db.save(slot(id,'hint'),true,start+DAY-40)
  assert.equal(trail(db,topic)[0].answer?.value.helped,true)
  assert.equal(trail(db,topic)[1].due,dayAt(start,0)+2)
})

test('calendar due dates are distinct from measured elapsed time across travel, DST and clock changes',()=>{
  // Noon on Saturday in New York. Noon eight days later follows spring forward.
  const before=Date.parse('2027-03-13T17:00:00Z'),after=Date.parse('2027-03-20T16:00:00Z')
  assert.equal(dayAt(before,300)+7,dayAt(after,240))
  assert.equal(elapsed(before,after),'6 days later')
  assert.equal(elapsed(start,start-10),'The device clocks disagree')
  assert.equal(elapsed(start,start+12000),'Less than a minute later')
  assert.equal(elapsed(start,start+60000),'1 minute later')
  assert.equal(elapsed(start,start+120*60000),'2 hours later')
  const db=memory()
  db.save(slot(id,'opened'),{from:before,due:dayAt(before,300)+1,offset:-780},before+6000)
  assert.equal(early(trail(db,topic)[0]),false)
  assert.equal(elapsed(before,before+6000),'Less than a minute later')
})

test('the first few due problems alternate subjects, preserve older questions and resume drafts first',()=>{
  const db=memory()
  for(const [i,t] of topics.entries())db.save(anchorKey(t),{...met,first:'miss'},start+i)
  const first=plan(db,topics,day+2)
  assert.equal(first.ready.length,3)
  assert.equal(first.more.length,topics.length-3)
  assert.notEqual(first.ready[0].topic.set.course,first.ready[1].topic.set.course)
  assert.equal(new Set([...first.ready,...first.more].map(roundId)).size,topics.length)
  const overdue=first.more.at(-1)!
  db.save(slot(overdue,'opened'),firstLook(overdue,0),start+10*DAY)
  assert.equal(roundId(plan(db,topics,day+12).ready[0]),roundId(overdue))
})

test('an imported mark cannot forge a grade, erase a hint, duplicate a hand-in or advance an unopened pair',()=>{
  const key=slot(id,'answer'),one=make(key,reply),two=make(key,{...reply,entry:'1'},start-1,'late')
  const opened=make(slot(id,'opened'),{from:start,due:day,offset:0})
  const hint=make(slot(id,'hint'),true)
  for(const entry of [one,hint,opened]){
    assert(handInRecord(entry.key))
    assert(transferable(entry))
    assert(!transferable({...entry,value:null}))
    assert(!newer({...entry,rev:'later',at:start+8},entry))
  }
  const bad=[make(key,{...reply,grade:100}),make(key,{...reply,entry:''}),make(key,{...reply,offset:-841}),
    make(key,{...reply,wait:30}),make(key,{...reply,skipped:true}),make(slot(id,'opened'),{from:-1,due:day,offset:0}),
    make(slot(id,'hint'),false),make(slot(id,'draft'),reply),make(key.replace('-a-','-c-'),reply)]
  for(const row of bad)assert(!transferable(row),JSON.stringify(row))
  const journal:Journal={id:'account',revision:0,entries:[]}
  const apply=(changes:Entry[])=>synchronize(journal,validateBatch({account:'account',changes,cursor:0}))
  assert.equal(apply([one,hint,opened]).changed,true)
  assert.equal(apply([two]).changed,false)
  assert.deepEqual(journal.entries[0].entry,one)
  const raw=JSON.stringify({app:'mechanical-mastery',schema:2,entries:[one,hint,opened]})
  assert.deepEqual(parseArchive(raw),[one,hint,opened])
  assert.throws(()=>parseArchive(raw.replace('"wait":7','"wait":0')))
})

test('changing the original exercise or travelling before a follow-up cannot postpone it',()=>{
  const db=memory(),key=anchorKey(topic)
  db.save(key,{...fresh,entry:'2.7'})
  assert.equal(studyStart(topic,db.entry(key)),undefined)
  db.save(key,met)
  const stamp=studyStart(topic,db.entry(key))!
  assert.deepEqual(stamp,{from:start,offset:new Date(start).getTimezoneOffset(),wait:1})
  const marker=startKey(topic)
  db.save(marker,stamp)
  assert(handInRecord(marker))
  assert(!transferable(make(marker,null)))
  assert(!transferable(make(marker,{...stamp,wait:7})))
  db.save(key,{...met,entry:'Edited 4 days later'},start+4*DAY)
  const step=trail(db,topic)[0]
  assert.equal(step.from,start)
  assert.equal(step.due,day+1)
  const upload=memory()
  upload.save(marker,stamp)
  assert.equal(trail(upload,topic).length,0)
  upload.save(key,met,start+5*DAY)
  assert.equal(plan(upload,[topic],day+2).ready[0].due,day+1)
})
