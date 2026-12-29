import test from 'node:test'
import assert from 'node:assert/strict'
import {type Entry,transferable} from '../../src/core/records'
import {DAY,dayAt} from '../../src/core/study'
import {courses,findCourse,href} from '../../src/degree/catalog'
import {labKey,labUrl} from '../../src/degree/labs/record'
import {viewAt} from '../../src/degree/labs/sequence'
import {investigations} from '../../src/degree/investigations'
import {weeks} from '../../src/degree/editions'
import {papers} from '../../src/degree/papers'
import {begin,resume,sealedAt,type Script} from '../../src/degree/paper'
import {evaluate,problemKey,record} from '../../src/degree/mark'
import {firstKey} from '../../src/degree/first'
import {readiness} from '../../src/degree/readiness'
import {entryKey,entryLink,type Response} from '../../src/degree/entry/record'
import {pairedProblems} from '../../src/degree/connections/pairs'
import {questionKey} from '../../src/degree/connections/record'
import {topics} from '../../src/degree/recall/queue'
import {slot,startKey,firstLook,planReply,trail,anchorKey} from '../../src/degree/recall/record'
import {courseRecord,type ExamLog} from '../../src/degree/record/track'
import {description} from '../../src/degree/record/plan'
import {planPath,chosenWeek,foundations} from '../../src/degree/advising/path'
import {findings} from '../../src/degree/advising/findings'
import {choose,goalSummary} from '../../src/degree/advising/choose'
import {checked,controls,wrong,exact} from './goal'

const now=Date.UTC(2027,2,5,12)
class Profile{
  data=new Map<string,Entry>()
  entry<T>(key:string){return this.data.get(key) as Entry<T>|undefined}
  get<T>(key:string){return this.data.get(key)?.value as T|undefined}
  put(key:string,value:unknown,at=now){
    const item={key,value,at,rev:'study-'+(this.data.size+1)}
    assert(transferable(item),key)
    this.data.set(key,item)
  }
}
const select=async(db:Profile,id='controls',log:ExamLog={active:[],finished:[]},week?:string)=>{
  const before=JSON.stringify([...db.data])
  const book=courseRecord(db,findCourse(id)!,log,dayAt(now,0))
  const readings=await findings(db,book,week)
  const goal=choose(book,readings,week)
  assert.equal(JSON.stringify([...db.data]),before,'opening recommendations must not edit records')
  return {book,goal}
}
const closed=(...finished:Script[])=>({active:[],finished})

test('all 476 goals are voluntary, all catalog paths move forward and shared foundations occur once',async()=>{
  const db=new Profile()
  for(const c of courses){
    const graph=foundations(c)
    assert.deepEqual(graph.direct.map(d=>d.id).sort(),[...c.prerequisites].sort())
    assert.deepEqual(new Set(graph.all.map(d=>d.id)).size,graph.all.length)
    assert(graph.all.every(subject=>subject.term<c.term))
    if(c.id==='capstone2')assert.equal(graph.all.length,27)
    const {book,goal}=await select(db,c.id)
    assert.equal(goal.samples.length,3,c.id)
    assert(goal.samples.every(s=>!s.attempted&&s.first==='Untried'))
    assert(!goal.working&&!goal.missing)
    assert(goalSummary(book,goal).includes('Check prerequisites'))
    const results=await findings(db,book)
    for(const row of book.rows){
      const url=planPath(c.id,row.row.id)
      const target=chosenWeek(new URL(url,'https://course.test').searchParams)
      assert.equal(target,row.row.id)
      assert.equal(choose(book,results,target).primary.path,row.path)
    }
  }
  for(const q of ['','week=0','week=15','week=3.8','week=-4','week=078','week=3&week=2','week=1e1'])assert.equal(chosenWeek(new URLSearchParams(q)),undefined)
  assert.equal(planPath('../settings'),'/courses')
  assert.equal(planPath('controls','1&paper=secret'),'/courses/controls?view=plan')
})

test('19 of 20 sends an independent confident miss to its week on the issued final',async()=>{
  for(const current of [true,false]){
    const {examLog,i}=await controls(now,current)
    const db=new Profile()
    const {goal,book}=await select(db,'controls',closed(examLog))
    assert.equal(goal.primary.path,'/courses/controls/11')
    assert(goal.signal?.important)
    assert(goal.signal.label.includes('Question '+(i+1)))
    assert.equal(goal.signal.label.includes('Earlier edition'),!current)
    assert.equal(goal.alternate,undefined)
    assert(!JSON.stringify(goal).includes('Private calculation'))
    for(const text of [goalSummary(book,goal),description(book,goal.primary)]){
      assert(text.includes('/courses/controls/11'))
      assert(!text.includes('Private calculation')&&!text.includes(examLog.id))
    }
    const other=await select(db,'controls',closed(examLog),'09')
    assert.equal(other.goal.primary.path,'/courses/controls/09')
    assert(other.goal.others.some(r=>r.week==='11'))
    const week=weeks.find(w=>w.course==='controls'&&w.id==='11')!
    const question=(await week.read()).practice[0]
    db.put(problemKey(week,0),checked(question,true),now+100)
    assert(!(await select(db,'controls',closed(examLog))).goal.signal)
  }
})
test('unanswered, invalid and uncertain are distinguishable, and a newer independent success supersedes a miss',async()=>{
  const {examLog,i,exam}=await controls(now)
  const db=new Profile()
  const entry=(value:string,confidence:'sure'|'guess'='sure',age=0)=>({...examLog,finished:now+age,rows:examLog.rows.map((r,j)=>j===i?{...r,entry:value,confidence}:r)})
  for(const s of ['','not a quantity']){
    const {goal}=await select(db,'controls',closed(entry(s)))
    assert.equal(goal.signal,undefined)
    assert.equal(goal.others.length,0)
  }
  const right=exact(exam.questions[i].task)
  const {goal}=await select(db,'controls',closed(entry(right,'guess')))
  assert.match(goal.signal!.reason,/guess/)
  assert(!goal.signal?.important)
  const follow=await select(db,'controls',closed(examLog,{...entry(right,'sure',1),id:'subsequent99'}))
  assert(!follow.goal.signal&&follow.goal.others.length===0)
  assert.equal(follow.goal.primary.path,'/courses/controls/case-14')
  const lost=await select(db,'controls',closed({...examLog,edition:'notfound'}))
  assert(lost.goal.missing&&!lost.goal.signal)
})
test('a live attempt is never looked inside, and a goal remains accessible beside the resume link',async()=>{
  const pub=papers.find(p=>p.current&&p.course==='controls')!
  const live=begin(pub,'privateactive',true,now)
  Object.defineProperty(live,'rows',{get:()=>{throw new Error('live answer read')}})
  const {goal,book}=await select(new Profile(),'controls',{active:[live],finished:[]},'08')
  assert.equal(goal.primary.path,resume(live))
  assert.equal(goal.samples.length,0)
  assert.equal(goal.alternate?.path,'/courses/controls/08')
  assert(!goalSummary(book,goal).includes(live.id))
  const fresh=await select(new Profile(),'controls',{active:[live],finished:[]})
  assert(fresh.goal.working)
  const report=goalSummary(fresh.book,fresh.goal)
  assert.match(report,/Resume (Midterm|Final)/)
  assert.match(report,/timer continues/)
  assert(!report.includes(live.id))
  assert(!report.includes('Check prerequisites'))
  assert(!description(book).includes(live.id))
})
test('for all 68 pairs, an error on the earlier method opens its source week and an application error opens the destination',async()=>{
  for(const row of pairedProblems){
    const pair=await row.read()
    for(const n of [1,2] as const){
      const db=new Profile()
      db.put(questionKey(row,1),checked(pair.recall,n!==1),now-2)
      db.put(questionKey(row,2),checked(pair.apply,n!==2),now-1)
      const {goal}=await select(db,row.to)
      assert.equal(goal.primary.path,n===1?href(row.from,row.before):href(row.to,row.after),row.title+' #'+n)
      assert.match(goal.signal!.again!.path,new RegExp('#problem-'+n+'$'))
      const task=n===1?pair.recall:pair.apply
      const old=checked(task,false),key=questionKey(row,n)
      const value=exact(task)
      db.put(firstKey(key),{first:'miss',submitted:old.submitted},now-2)
      db.put(key,record({...old,entry:value},evaluate(task,value)))
      const revised=await select(db,row.to)
      assert(!revised.goal.signal&&revised.goal.others.length===0)
      assert.equal(revised.book.connected.find(l=>l.row===row)!.items[n-1].first,'miss')
    }
  }
})
test('an incorrect second return has a repair route with no new date and no invented third return',async()=>{
  const db=new Profile(),t=topics.find(t=>t.set.course==='controls'&&t.week==='11')!
  const initial=(await t.row.read()).practice[t.anchor-1]
  const pair=(await t.set.read()).find(q=>q.week===t.week)!
  db.put(anchorKey(t),checked(initial,true),now-11*DAY)
  db.put(startKey(t),{from:now-11*DAY,offset:0,wait:1},now-11*DAY)
  for(const n of [0,1] as const){
    const r=trail(db,t)[n],task=pair.checks[n],at=now-(n===0?9:1)*DAY
    db.put(slot(r,'opened'),firstLook(r,0),at)
    const reply:Response={entry:n===0?exact(task):wrong(task),confidence:'sure',skipped:false,helped:false}
    db.put(slot(r,'answer'),planReply(task,reply,0),at+100)
  }
  const {book,goal}=await select(db)
  assert.equal(book.ready,0)
  assert.equal(goal.signal?.source,'recall')
  assert.equal(goal.primary.path,'/courses/controls/11')
  assert.match(goal.signal!.label,/Second return/)
  assert.match(goal.signal!.again!.path,/subject=controls&round=.+-b$/)
  assert.equal(trail(db,t).length,2)
})
test('entry evidence stays with an individual skill, and an orphan follow-up never earns a result',async()=>{
  const db=new Profile(),r=readiness.find(s=>s.course==='capstone2')!
  const item=(await r.read())[0]
  const key=entryKey(r,0,'initial','answer')
  db.put(entryKey(r,0,'followup','answer'),{entry:exact(item.checks[1]),confidence:'sure',skipped:false,helped:false})
  const before=await select(db,r.course)
  assert(before.goal.samples.every(s=>!s.attempted&&!s.second))
  db.put(key,{entry:wrong(item.checks[0]),confidence:'sure',skipped:false,helped:false},now-1)
  const after=await select(db,r.course)
  assert(after.goal.samples[0].attempted)
  assert.equal(after.goal.samples[0].link,entryLink(r.course,0,'followup'))
  assert(!after.goal.signal)
  const only=new Profile()
  only.put(key,db.get(key))
  const {goal}=await select(only,r.course)
  assert.equal(goal.primary.path,item.repair.url)
  assert.equal(goal.signal?.again?.path,entryLink(r.course,0,'followup'))
  assert.equal(goal.samples.filter(s=>s.attempted).length,1)
})
test('a miss takes priority over a correct guess in the same exam week, including earlier editions',async()=>{
  for(const live of papers.filter(p=>p.current)){
    const old=papers.find(p=>p.course===live.course&&p.id===live.id&&!p.current)
    for(const pub of old?[live,old]:[live]){
      const paper=await pub.read()
      const first=paper.questions.findIndex(q=>paper.questions.filter(x=>x.week===q.week).length>1)
      const second=paper.questions.findLastIndex(q=>q.week===paper.questions[first].week)
      assert(first>=0&&second>first)
      const run=begin(pub,'examplepaper99',false,now-500000)
      for(const [i,q] of paper.questions.entries()){
        run.rows[i].entry=i===second?wrong(q.task):exact(q.task)
        run.rows[i].confidence=i===first?'guess':''
      }
      const {goal}=await select(new Profile(),pub.course,closed(sealedAt(run,now)))
      assert(goal.signal?.label.includes('Question '+(second+1)+' · '),pub.course+' '+pub.id)
      assert(goal.signal&&!goal.signal.uncertain)
    }
  }
})
test('the most recent checked miss survives, and viewing a solution never becomes a later check',async()=>{
  const week=weeks.find(w=>w.course==='controls'&&w.id==='11')!
  const q=(await week.read()).practice
  const db=new Profile()
  db.put(problemKey(week,0),checked(q[0],false),now-60)
  db.put(problemKey(week,1),checked(q[1],false),now-30)
  assert.equal((await select(db)).goal.signal?.again?.path,href(week.course,week.id)+'#problem-2')
  const {examLog}=await controls(now)
  const answer=checked(q[0],true)
  const slot=problemKey(week,0)
  db.put(firstKey(slot),{first:answer.first,submitted:answer.submitted},now-20)
  db.put(slot,{...answer,reveal:true},now+40)
  assert.equal((await select(db,'controls',closed(examLog))).goal.signal?.source,'exam')
  db.put(slot,{...answer,reveal:true,tries:2,checkedAt:now-15},now+50)
  assert.equal((await select(db,'controls',closed(examLog))).goal.signal?.source,'exam')
})
test('correct application work does not bring back an earlier prerequisite miss after practice',async()=>{
  const db=new Profile(),link=pairedProblems.find(r=>r.to==='controls'&&r.from==='linear')!
  const p=await link.read(),w=weeks.find(u=>u.course===link.to&&u.id===link.after)!
  db.put(questionKey(link,1),checked(p.recall,false),now-10)
  db.put(problemKey(w,0),checked((await w.read()).practice[0],true),now-5)
  db.put(questionKey(link,2),checked(p.apply,true))
  assert(!(await select(db)).goal.all.some(f=>f.source==='pair'))
})
test('a skipped follow-up cannot erase a missed prerequisite',async()=>{
  const db=new Profile()
  const r=readiness.find(v=>v.course==='controls')!,e=(await r.read())[0]
  db.put(entryKey(r,0,'initial','answer'),{entry:wrong(e.checks[0]),confidence:'sure',helped:false,skipped:false},now-200)
  db.put(entryKey(r,0,'followup','answer'),{entry:'',confidence:'',helped:false,skipped:true},now)
  const {goal}=await select(db)
  assert.equal(goal.primary.path,e.repair.url)
  assert.equal(goal.samples[0].second,'Skipped')
  assert.equal(goal.signal?.important,true)
})
test('each investigation resumes its own calculation and forecast with and without an explicit goal',async()=>{
  for(const row of investigations){
    const lab=await row.read()
    const first=viewAt(row,lab,0).problems.find(q=>q.task)
    if(!first?.task)continue
    const db=new Profile()
    const slot=labKey(row,`q${first.n}`)
    db.put(labKey(row,'staged'),true,now-12)
    const tried=checked(first.task,false)
    db.put(slot,tried,now-10)
    const path=labUrl(row)
    assert((await select(db,row.course)).goal.primary.path.startsWith(path),path)
    db.put(slot,{...tried,entry:exact(first.task)},now-5)
    for(const week of [undefined,row.week]){
      const {goal}=await select(db,row.course,closed(),week)
      assert.equal(goal.primary.path,path+'#problem-'+first.n)
    }
    if(!row.trials)continue
    const pending=new Profile()
    pending.put(labKey(row,'staged'),true,now-5)
    pending.put(labKey(row,'forecast1'),'The next observation should be smaller.')
    for(const week of [undefined,row.week]){
      assert.equal((await select(pending,row.course,closed(),week)).goal.primary.path,path+'#forecast')
    }
  }
})
