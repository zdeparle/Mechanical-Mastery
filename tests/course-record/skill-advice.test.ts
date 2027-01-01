import test from 'node:test'
import assert from 'node:assert/strict'
import {dayAt,DAY} from '../../src/core/study'
import {readiness} from '../../src/degree/readiness'
import {entryKey} from '../../src/degree/entry/record'
import {weeks} from '../../src/degree/editions'
import {deriveAt} from '../../src/degree/derivations'
import {formulaKey,checkIn} from '../../src/degree/algebra/record'
import {compareFormula} from '../../src/degree/algebra/check'
import {evaluate,fresh,problemKey,record} from '../../src/degree/mark'
import {firstKey} from '../../src/degree/first'
import {begin,resume} from '../../src/degree/paper'
import {papers} from '../../src/degree/papers'
import {planReply,trail,slot,firstLook} from '../../src/degree/recall/record'
import {byWeek} from '../../src/degree/recall/queue'
import {field,level} from '../../src/degree/advising/transfer/record'
import {goalSummary} from '../../src/degree/advising/choose'
import {checked,controls,exact} from './goal'
import {Learner,fieldsPaper,now,reply} from './recovery'

const week=(course:string,id:string)=>weeks.find(w=>w.course===course&&w.id===id)!
const opening=readiness.find(r=>r.course==='calc2')!
const key=entryKey(opening,0,'initial','answer')
const later=now+10*DAY

test('a fresh result leads while a different prerequisite, problem and publication remain visible',async()=>{
  const first=week('calc2','01')
  const {practice}=await first.read()
  for(const [i,entry] of [[0,'1'],[1,'1']] as const){
    const db=new Learner()
    db.put(key,reply('-9'))
    const issue=(await db.plan('calc2')).signal!
    assert.equal(issue.source,'entry')
    assert(issue.important)
    const grade=evaluate(practice[i],entry)
    assert.equal(grade.state,i?'miss':'correct')
    db.put(problemKey(first,i),record({...fresh,entry},grade),now+1000)
    const next=await db.plan('calc2',later)
    assert(next.others.some(a=>a.key===issue.key))
    assert.equal(next.signal?.source,i?'set':undefined)
    assert.equal(next.methods[0].method.sources[0],issue.key)
    assert.equal(next.samples[0].first,'Incorrect')
    assert.equal(next.methods[0].fresh,0)
    const other=await db.plan('calc2',later,undefined,'12')
    assert.equal(other.primary.path,'/courses/calc2/12')
    assert(other.others.some(a=>a.key===issue.key))
  }
  const db=new Learner()
  const {examLog}=await controls(now)
  const clean=papers.find(p=>p.current&&p.course==='controls'&&p.id==='final-b')!
  const form=begin(clean,'alternate0003',false,now+2000)
  const paper=await clean.read()
  for(const [i,{task}] of paper.questions.entries()){
    form.rows[i].entry=exact(task)
    form.rows[i].confidence='sure'
  }
  form.observed=form.finished=now+600000
  const s=await db.plan('controls',later,{active:[],finished:[form,examLog]})
  assert(!s.signal)
  assert(s.others.some(x=>x.source==='exam'&&x.week==='11'))
  assert.equal(s.primary.path,'/courses/controls/case-14')
})

test('all 102 repaired prerequisites get a real return date and keep their original outcome',async()=>{
  let n=0
  for(const bank of readiness){
    const rows=await bank.read()
    const db=new Learner()
    for(const [i,row] of rows.entries()){
      db.put(entryKey(bank,i,'initial','answer'),reply(exact(row.checks[0]),{helped:true}),now)
      db.put(entryKey(bank,i,'followup','answer'),reply(exact(row.checks[1])),now+1000)
    }
    const s=await db.plan(bank.course,now+2*DAY)
    assert(!s.signal)
    for(const sample of s.samples){
      assert.equal(sample.first,'Correct with a hint')
      assert.equal(sample.second,'Correct without a hint')
      assert.equal(sample.recheck?.due,dayAt(now+1000)+3)
      n++
    }
    if(bank.course==='calc2'){
      assert.equal(s.methods[0].next?.due,dayAt(now+1000)+3)
      assert(!s.methods[0].reviewDue)
      assert((await db.plan(bank.course,later)).methods[0].reviewDue)
    }
  }
  assert.equal(n,102)
})

test('out-of-order help, skips and orphans need more than a right-looking answer',async()=>{
  const follow=entryKey(opening,0,'followup','answer')
  const hint=entryKey(opening,0,'followup','hint')
  for(const delta of [-1,0,1]){
    const db=new Learner()
    db.put(follow,reply('1'),now+100)
    assert(!(await db.plan('calc2')).samples[0].recheck)
    db.put(key,reply('-9'))
    db.put(hint,true,now+100+delta)
    const plan=await db.plan('calc2',later)
    assert.equal(plan.samples[0].second,delta>0?'Correct without a hint':'Correct with a hint')
    assert.equal(!!plan.signal,delta<=0)
    assert.equal(!!plan.samples[0].recheck,delta>0)
  }
  const db=new Learner()
  db.put(key,reply('-9'))
  db.put(follow,reply('',{confidence:'',skipped:true}),now+100)
  const s=await db.plan('calc2',later)
  assert.equal(s.signal?.source,'entry')
  assert(!s.samples[0].recheck)
})

test('a guided straight-wire result cannot erase a missed arc field, a subsequent independent arc can',async()=>{
  const db=new Learner()
  const exam=await fieldsPaper(now)
  const log={active:[],finished:[exam]}
  const row=week('physics2','08')
  const task=(await row.read()).practice[0]
  assert.equal(evaluate(task,'30').state,'correct')
  db.put(problemKey(row,0),record({...fresh,entry:'30',reveal:true},evaluate(task,'30')),now+100)
  const goal=await db.plan('physics2',later,log)
  const missed=goal.others.find(r=>r.source==='exam')!
  assert.equal(goal.signal?.source,'set')
  assert.equal(missed.key,'exam-final-a-'+exam.edition+'-1')
  const e=goal.methods[0],m=e.method,id=m.editions[0]
  assert.deepEqual(m.sources,[missed.key])
  const q=(await m.read())[0].task
  db.put(field(m,id,'opened'),{from:now,offset:0,due:e.next!.due},now+500)
  db.put(field(m,id,'answer'),planReply(q,reply(exact(q)),0),now+1000)
  const after=await db.plan('physics2',later,log)
  assert.equal(after.unresolved.length,1)
  assert.equal(after.unresolved[0].source,'set')
  assert.equal(level(after.methods[0]),'In progress')
  assert.equal(after.methods[0].fresh,1)
  assert.equal(after.book.finished[0].rows[0].entry,'0')
  const newer=await fieldsPaper(now+2000)
  const again=await db.plan('physics2',later,{active:[],finished:[newer,exam]})
  assert(again.unresolved.some(r=>r.source==='exam'))
  const solved=await db.plan('physics2',later,{active:[],finished:[await fieldsPaper(now+3000,false),newer,exam]})
  assert(!solved.unresolved.some(r=>r.source==='exam'))
})

test('an isolated factor-of-two derivation error directs the learner to the original formula and a new trajectory',async()=>{
  const q=await deriveAt('physics2','07')!.read()
  const expr='-E*(M-m)/(q*B*b)'
  const db=new Learner()
  assert.equal(compareFormula(q,expr).state,'miss')
  db.put(formulaKey(q,'input'),expr)
  assert(checkIn(db,q,expr,false))
  const s=await db.plan('physics2',later)
  assert.equal(s.primary.path,'/courses/physics2/07#derive')
  assert.equal(s.signal?.source,'formula')
  assert.equal(s.methods[0].method.sources[0],s.signal.key)
  assert.equal(s.methods[0].method.repair.path,s.primary.path)
  const original=db.get(formulaKey(q,'first'))
  db.put(formulaKey(q,'input'),q.expected,now+100)
  const unfinished=await db.plan('physics2',later)
  assert(!unfinished.signal)
  assert.equal(unfinished.primary.action,'Continue the formula')
  db.put(formulaKey(q,'last'),{entry:q.expected,correct:true,guided:false},now+150)
  const revised=await db.plan('physics2',later)
  assert.equal(revised.book.derivedFirst,0)
  assert(revised.others.some(r=>r.reason.includes('corrected')))
  assert.deepEqual(db.get(formulaKey(q,'first')),original)
  const independent=new Learner()
  assert.equal(compareFormula(q,q.expected).state,'correct')
  assert(checkIn(independent,q,q.expected,true))
  independent.put(formulaKey(q,'solution'),true,now+20)
  const laterLook=await independent.plan('physics2',later)
  assert.equal(laterLook.book.derivedFirst,1)
  assert.equal(laterLook.unresolved.length,0)
  assert.equal(laterLook.methods.length,0)
})

test('multiple checks at one lesson URL retain their own issues, including later browsing and a stale assisted copy',async()=>{
  const db=new Learner()
  const row=week('physics1','02')
  const {practice}=await row.read()
  for(const i of [0,1])db.put(problemKey(row,i),checked(practice[i],false),now+i)
  const item=problemKey(row,3)
  const work=checked(practice[3],true)
  db.put(firstKey(item),{first:work.first,submitted:work.submitted},now+2)
  db.put(item,{...work,reveal:true,help:true,checkedAt:now+2},now+9000)
  const s=await db.plan('physics1',later)
  assert.equal(s.unresolved.length,2)
  assert.equal(new Set(s.unresolved.map(r=>r.path)).size,1)
  assert.equal(new Set(s.unresolved.map(r=>r.key)).size,2)
  assert.equal(s.methods.length,0,'later help is not backdated')
  const guided=new Learner()
  guided.put(item,{...fresh,reveal:true})
  assert.equal((await guided.plan('physics1',later)).methods.length,1)
  guided.put(item,{...work,first:'guided',reveal:true})
  assert.equal((await guided.plan('physics1',later)).methods.length,1)
  const earlier=new Learner()
  earlier.put(item.replace(/-[a-f0-9]{12}$/,'-123456abcdef'),checked(practice[3],false))
  assert.equal((await earlier.plan('physics1',later)).methods.length,0)
})

test('no new application is offered during a live paper, even with an open check and a pinned destination',async()=>{
  const db=new Learner()
  const exam=await fieldsPaper(now)
  const plan=await db.plan('physics2',later,{active:[],finished:[exam]})
  const m=plan.methods[0].method
  db.put(field(m,m.editions[0],'opened'),{from:now,due:dayAt(now),offset:0},now+1000)
  const pub=papers.find(p=>p.current&&p.id==='final-b'&&p.course==='physics2')!
  const live=begin(pub,'activecheck06',true,now+1500)
  Object.defineProperty(live,'rows',{get:()=>{throw Error('inspected live answers')}})
  const s=await db.plan('physics2',later,{active:[live],finished:[exam]},'04')
  assert.equal(s.primary.path,resume(live))
  assert.equal(s.alternate?.path,'/courses/physics2/04')
  assert.equal(s.unresolved.length+s.samples.length+s.methods.length,0)
  assert(!s.finish)
  assert.doesNotMatch(goalSummary(s.book,s),/activecheck06|Private field calculation|\?paper=|Magnetic fields of circular arcs/)
})

test('the observer-frame return can settle its anchor but never settles the launch constraint beside it',async()=>{
  const w=week('physics1','02')
  const {practice}=await w.read()
  const topic=byWeek.get(w)!
  assert.equal(topic.anchor,3)
  const pair=(await topic.set.read()).find(q=>q.week===w.id)!
  for(const variant of ['fresh','stale','help before','help later','skip']){
    const db=new Learner()
    db.put(problemKey(w,2),checked(practice[2],false),now-DAY)
    db.put(problemKey(w,3),checked(practice[3],false),now)
    const a=trail(db,topic)[0]
    db.put(slot(a,'opened'),firstLook(a,0),now+100)
    db.put(slot(a,'answer'),planReply(pair.checks[0],reply('-999'),0),now+500)
    assert.equal((await db.plan('physics1',now+600)).returns['02'].a?.split(' · ')[0],'Incorrect')
    const b=trail(db,topic)[1]
    const t=now+8*DAY
    db.put(slot(b,'opened'),firstLook(b,0),variant==='stale'?now-1000:t)
    const response=variant==='skip'?reply('',{skipped:true,confidence:''}):reply(exact(pair.checks[1]))
    db.put(slot(b,'answer'),planReply(pair.checks[1],response,0),t+100)
    if(variant.startsWith('help'))db.put(slot(b,'hint'),true,t+(variant==='help before'?10:110))
    const s=await db.plan('physics1',later)
    const anchor=s.unresolved.some(i=>i.key===problemKey(w,2))
    const active=s.unresolved.some(i=>i.source==='recall')
    assert.equal(anchor,!['fresh','help later'].includes(variant))
    assert.equal(active,anchor)
    assert.equal(s.methods.length,1)
    assert(s.unresolved.some(i=>i.key===problemKey(w,3)))
    assert.equal(s.returns['02'].objective,pair.objective)
    assert.match(s.returns['02'].b!,variant==='stale'?/Timing unclear/:variant==='skip'?/Skipped/:
      variant==='help before'?/with a hint/:/Correct without a hint · First opened 7 days later/)
  }
})
