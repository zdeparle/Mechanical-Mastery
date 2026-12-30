import {lazy,Suspense,useMemo,useState} from 'react'
import {ArrowRight} from 'lucide-react'
import {go,Link,shortDate,useRoute} from '../../core/route'
import {calendarLabel} from '../../core/study'
import {useVault} from '../../core/vault'
import {Back,Fold,Loader,Tag} from '../../ui/base'
import {findCourse,href} from '../catalog'
import {volumeFor} from '../books/volumes'
import {AssignedReading,FirstAttempt} from '../entry/Question'
import {outcome} from '../entry/record'
import {recallSets} from '../returns'
import {useToday} from './Reminder'
import {topics} from './queue'
import {earlierRounds} from './archive/read'
import {EarlierList,EarlierResponse} from './archive/Archive'
import {early,elapsed,firstLook,plan,planReply,recallPath,reviewPath,roundId,roundPath,slot,trail,
  type Round,type Topic} from './record'
import type {RecallPair} from './types'
import '../entry/entry.css'
import './recall.css'

const courseName=(id:string)=>findCourse(id)!.title
const linkTo=(t:Topic)=>href(t.set.course,t.week)+'#problem-'+t.anchor
const offset=()=>new Date().getTimezoneOffset()
const prefix=(r:Round)=>r.variant==='a'?'First return':'Second return'

function useSubject(){
  const id=useRoute().query.get('subject')
  return id&&recallSets.some(r=>r.course===id)?id:undefined
}

function Start({round,label}:{round:Round,label:string}){
  const db=useVault()
  const subject=useSubject()
  const [problem,setProblem]=useState('')
  function begin(){
    const field=slot(round,'opened')
    if(db.get(field)||db.put(field,firstLook(round,offset())))go(roundPath(round,subject))
    else setProblem('This device could not save the opening time. Check your storage and try again.')
  }
  return <>
    <button className="primary" type="button" onClick={begin}>{label}<ArrowRight size={18}/></button>
    {problem&&<p className="oxide" role="alert">{problem}</p>}
  </>
}

function Enroll({selected}:{selected?:string}){
  const [subject,pick]=useState(selected??recallSets[0].course)
  const [index,select]=useState(0)
  const choices=topics.filter(t=>t.set.course===subject)
  const topic=choices[index]??choices[0]
  return <section className="stack head-rule">
    <h2>Choose a starting problem</h2>
    <p>Check the problem in the lesson or read its solution. That puts two different questions on your schedule.</p>
    <div className="stack">
      <label className="field">Course
        <select value={subject} onChange={e=>{pick(e.target.value);select(0)}}>
          {recallSets.map(({course})=><option value={course} key={course}>{courseName(course)}</option>)}
        </select>
      </label>
      <label className="field">Week
        <select value={index} onChange={e=>select(Number(e.target.value))}>
          {choices.map((t,i)=><option value={i} key={t.week}>{t.week} · {t.row.title}</option>)}
        </select>
      </label>
    </div>
    <div><Link href={linkTo(topic)}>Open week {Number(topic.week)}, problem {topic.anchor} <ArrowRight size={16}/></Link></div>
  </section>
}

function Past({rows}:{rows:Round[]}){
  const subject=useSubject()
  const [course,pick]=useState(''),[n,show]=useState(8)
  const choices=Array.from(new Set(rows.map(r=>r.topic.set.course)))
  const filter=choices.includes(course)?course:''
  const visible=filter?rows.filter(r=>r.topic.set.course===filter):rows
  if(!visible.length)return null
  return <section className="stack head-rule" id="previous">
    <h2>Review past responses</h2>
    {choices.length>1&&<label className="field">Filter by course
      <select value={filter} onChange={e=>{pick(e.target.value);show(8)}}>
        <option value="">All your courses</option>
        {choices.map(id=><option key={id} value={id}>{courseName(id)}</option>)}
      </select>
    </label>}
    <div>{visible.slice(0,n).map(r=><Link className="ruled-row" href={roundPath(r,subject)} key={roundId(r)}>
      <span>{courseName(r.topic.set.course)} · Week {Number(r.topic.week)}
        <small>{prefix(r)} · {shortDate(r.answer!.at)}{r.answer!.value.skipped?' · Skipped':r.answer!.value.helped?' · Hint opened':''}</small>
      </span><ArrowRight size={18}/>
    </Link>)}</div>
    {n<visible.length&&<button type="button" className="link" onClick={()=>show(n+8)}>Show more responses</button>}
  </section>
}

function Schedule({list,missing}:{list:ReturnType<typeof plan>,missing:boolean}){
  const subject=useSubject()
  const {ready,more,waiting,history}=list
  const waitingDates=new Map<number,number>()
  for(const {due} of waiting)waitingDates.set(due,(waitingDates.get(due)??0)+1)
  const hasWork=!!(ready.length||waiting.length||history.length)
  return <article className="page flow degree reader recall">
    <header className="stack">
      {subject?<Back href={href(subject)+'?view=record'}>{courseName(subject)} · Course record</Back>:
        <Back href="/courses">Undergraduate coursework</Back>}
      <Tag>{subject?courseName(subject):'Review schedule'}</Tag>
      <h1>Practice from memory</h1>
      <p className="lead">Close your notes. Try a new problem before you see the topic, your earlier work or the method.</p>
      {missing&&<p role="status" className="inkline">This question isn’t open in the current profile. Choose a question here or sign in to the account you used.</p>}
    </header>
    <div className="degree-spread">
      <aside className="stack head-rule">
        <h2>Your schedule</h2>
        {subject&&<Link className="link" href={recallPath}>All courses · Mixed practice</Link>}
        <dl className="recall-counts">{[['Ready',ready.length+more.length],['Upcoming',waiting.length],['Recorded',history.length]].map(([name,n])=>
          <div key={name}><dt>{name}</dt><dd>{n}</dd></div>)}</dl>
        <Fold title="How timing works">
          <p>After a correct first try in the lesson, come back the next day. If you missed the problem or studied the solution first, try a new one today.</p>
          <p>After the first return, a correct answer without a hint schedules another question in seven days. A miss, skip, hint or uncertain answer brings it forward to tomorrow.</p>
          <p>You can start early. The record shows when you first saw the question. These checks do not change grades or workshop mastery.</p>
        </Fold>
      </aside>
      <div className="flow">
        {!!ready.length&&<section className="stack head-rule">
          <h2>{ready[0].opened?'Continue your question':'Ready to try'}</h2>
          <p>{subject?'These questions come from '+courseName(subject)+'. Choose mixed practice to review other courses too.':
            'Take one question at a time. If several subjects are due, the next question can come from a different course.'}</p>
          <div>{ready.map((r,i)=><div className="recall-line" key={roundId(r)}>
            <span>{prefix(r)}<small>{r.opened?'Opened '+shortDate(r.opened.at):'Due '+calendarLabel(r.due)}</small></span>
            <Start round={r} label={(r.opened?'Resume':'Start')+' question '+(i+1)}/>
          </div>)}</div>
          {more.length>0&&<small>{more.length} more available. Your schedule updates after each response.</small>}
        </section>}
        {!ready.length&&hasWork&&<section className="stack head-rule">
          <h2>Nothing due today</h2>
          <p>{waiting.length?'Your next problem is scheduled for '+calendarLabel(waiting[0].due)+'.':'You’ve reached the end of your current schedule. Pick another week when you’re ready.'}</p>
        </section>}
        {waiting.length>0&&<section className="stack head-rule">
          <h2>Coming up</h2>
          <dl className="recall-counts">{Array.from(waitingDates).map(([day,count])=>
            <div key={day}><dt>{calendarLabel(day)}</dt><dd>{count} {count===1?'question':'questions'}</dd></div>)}</dl>
          <Fold title="Start before the scheduled date">
            <p>Opening the next problem now marks it as an early look, even if you answer it later.</p>
            <Start round={waiting[0]} label="Start early"/>
          </Fold>
        </section>}
        <Enroll key={subject??'all'} selected={subject}/>
        <Past rows={history}/>
        <EarlierList subject={subject}/>
      </div>
    </div>
  </article>
}

function Reader({round,pair,next}:{round:Round,pair:RecallPair,next?:Round}){
  const db=useVault()
  const subject=useSubject()
  const {topic,variant,answer,opened}=round
  const task=pair.checks[variant==='a'?0:1]
  const rows=trail(db,topic)
  const later=rows[1]
  const correct=outcome(task,answer?.value)==='correct'
  // In a mixed session even the heading colour can identify the course.
  // Reveal the book only once this response is on file.
  const volume=!subject&&answer?volumeFor(topic.set.course):undefined
  return <article className="page narrow flow degree reader readiness recall" data-volume={volume}>
    <header className="stack">
      <Back href={reviewPath(subject)}>Review schedule</Back>
      <Tag>{prefix(round)} / {early(round)?'Opened early':'Scheduled practice'}</Tag>
      <h1>{answer?'Your response':'Try from memory'}</h1>
    </header>
    <section className="stack head-rule">
      <FirstAttempt task={task} drawing={pair.drawings?.[variant]} field={part=>slot(round,part)} reply={answer?.value}
        prepare={r=>planReply(task,r,offset())}/>
    </section>
    {answer&&<section className="stack head-rule">
      <Tag>{courseName(topic.set.course)} / Week {Number(topic.week)}</Tag>
      <h2>{topic.row.title}</h2>
      <p>{pair.objective}</p>
      <p className="caption">First opened · {shortDate(opened!.at)} · {elapsed(round.from,opened!.at)}{early(round)?' · Before the scheduled date':''}. {answer.value.skipped?'Skipped':'Answered'} {shortDate(answer.at)}.</p>
      {variant==='a'&&later&&!later.opened&&<p>{correct?
        'You answered correctly without help. Try the next problem on '+calendarLabel(later.due)+'.':
        'Explain the key step in your own words, then close the solution. Try a different problem on '+calendarLabel(later.due)+'.'}</p>}
      {variant==='b'&&<p>{correct?'Both questions are on record. Try to explain what stayed the same when the setting changed.':
        'Rework the original problem without looking at your notes. Identify the first step where your reasoning and the solution differ.'}</p>}
      <div className="actions">
        <Link href={linkTo(topic)}>Revisit the lesson problem</Link>
        {variant==='b'&&<Link href={roundPath(rows[0],subject)}>Review first response</Link>}
        {variant==='a'&&later?.opened&&<Link href={roundPath(later,subject)}>{later.answer?'Review second response':'Resume second question'}</Link>}
      </div>
      <AssignedReading url={href(topic.set.course,topic.week)}/>
      <div className="actions">
        {next&&<Start round={next} label={next.opened?'Resume another question':'Try another question'}/>}
        <Link href={reviewPath(subject)}>Back to schedule</Link>
      </div>
    </section>}
  </article>
}

function Selected({round,next}:{round:Round,next?:Round}){
  const {set,week}=round.topic
  const Page=useMemo(()=>lazy(async()=>{
    const pair=(await set.read()).find(p=>p.week===week)!
    return {default:(props:{round:Round,next?:Round})=><Reader {...props} pair={pair}/>}
  }),[set,week])
  return <Suspense fallback={<Loader label="Opening question…"/>}><Page key={roundId(round)} round={round} next={next}/></Suspense>
}

export default function Recall(){
  const {query}=useRoute()
  const db=useVault(),today=useToday()
  const subject=useSubject()
  const list=plan(db,subject?topics.filter(t=>t.set.course===subject):topics,today)
  const id=query.get('round')
  const round=id&&[...list.ready,...list.more,...list.history].find(r=>r.opened&&roundId(r)===id)
  if(round)return <Selected key={roundId(round)} round={round} next={list.ready[0]}/>
  const earlier=id&&earlierRounds(db).find(r=>r.id===id&&(!subject||r.topic.set.course===subject))
  if(earlier)return <EarlierResponse row={earlier} subject={subject}/>
  return <Schedule list={list} missing={!!id}/>
}
