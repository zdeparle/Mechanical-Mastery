import {lazy,Suspense,useState} from 'react'
import {ArrowRight,Download} from 'lucide-react'
import {go,Link,useRoute} from '../../core/route'
import {useVault} from '../../core/vault'
import {calendarLabel} from '../../core/study'
import {Action,Back,Fold,Loader,Tag} from '../../ui/base'
import {courses,href,terms,type Course} from '../catalog'
import {weeks} from '../editions'
import {entryPath} from '../entry/record'
import {recordPath} from '../record/path'
import {pairedProblems} from '../connections/pairs'
import {casePath} from '../connections/record'
import {termUrl} from '../term'
import type {CourseRecord} from '../record/track'
import {planPath,foundations} from './path'
import {useAdvice} from './useAdvice'
import {goalSummary,type Selection} from './choose'
import {history} from '../desk'
import {methods} from './transfer/catalog'
import {field} from './transfer/record'
import {Applications} from './transfer/Applications'
import './advising.css'

const Practice=lazy(()=>import('./transfer/Practice'))

function Aim({course,week}:{course:Course,week?:string}){
  const [id,setId]=useState(course.id)
  const [goal,setGoal]=useState(week??'')
  return <form className="aim" aria-label="Choose a destination" onSubmit={e=>{
    e.preventDefault()
    go(planPath(id,goal))
  }}>
    <label className="field">Course
      <select value={id} onChange={e=>{setId(e.target.value);setGoal('')}}>
        {terms.map((name,i)=><optgroup label={'Term '+(i+1)+' · '+name} key={name}>
          {courses.filter(c=>c.term===i+1).map(c=><option key={c.id} value={c.id}>{c.title}</option>)}
        </optgroup>)}
      </select>
    </label>
    <label className="field">Destination
      <select value={goal} onChange={e=>setGoal(e.target.value)}>
        <option value="">Follow my work</option>
        {weeks.filter(r=>r.course===id).map(r=><option key={r.id} value={r.id}>Week {r.id} · {r.title}</option>)}
      </select>
    </label>
    <button className="secondary" type="submit" disabled={id===course.id&&goal===(week??'')}>Update plan</button>
  </form>
}
function PriorCourses({course,choice}:{course:Course,choice:Selection}){
  const {direct,earlier}=foundations(course)
  if(!direct.length)return null
  return <section className="head-rule stack" aria-labelledby="prior-courses">
    <h2 id="prior-courses">Where the methods come from</h2>
    <p>Each pair follows the same machine or experiment across two courses. Try both problems and explain what changed.</p>
    <div>{direct.map(c=>{
      const link=pairedProblems.find(r=>r.from===c.id&&r.to===course.id)!
      const some=choice.samples.some(s=>s.attempted&&s.url.startsWith(href(c.id)+'/'))
      return <section className="prior-method stack-tight" key={c.id}>
        <span className="mini">Term {c.term} / {c.title}</span>
        <h3><Link href={casePath(link)}>{link.title}</Link></h3>
        <div className="actions">
          <Link href={href(c.id,link.before)}>{c.title} · Week {link.before}</Link>
          <ArrowRight size={15} aria-hidden/>
          <Link href={href(course.id,link.after)}>{course.title} · Week {link.after}</Link>
        </div>
        {choice.samples.length>0&&<small>{some?'A starting question you answered points back to this course.':'No answered starting question covers this course.'}</small>}
      </section>
    })}</div>
    {!!earlier.length&&<Fold title={'Trace the path through '+earlier.length+' earlier '+(earlier.length===1?'subject':'subjects')}>
      <p>Follow any subject back to its own study plan. Shared prerequisites appear once.</p>
      <ol className="prior-list">{earlier.map(c=><li key={c.id}>
        <span className="mini">Term {c.term}</span> <Link href={planPath(c.id)}>{c.title}</Link>
      </li>)}</ol>
    </Fold>}
  </section>
}
function StartingSkills({course,choice,today}:{course:Course,choice:Selection,today:number}){
  const n=choice.samples.filter(s=>s.attempted).length
  return <section className="head-rule stack" aria-labelledby="sampled-methods">
    <h2 id="sampled-methods">Starting skills</h2>
    <p>{n} of {choice.samples.length} opening questions answered. Each tests one method. Follow-ups come after feedback and have their own results.</p>
    <ol className="sample-list">{choice.samples.map(s=><li key={s.title}>
      <div className="stack-tight">
        <Link href={s.link}><strong>{s.title}</strong></Link>
        <small>{s.first}{s.second?' · Follow-up · '+s.second:''}</small>
        {s.recheck&&<small>{today>=s.recheck.due?'Due now':'Review on '+calendarLabel(s.recheck.due)} · Reconstruct the method on paper. The follow-up link reopens your saved answer.</small>}
        <Link className="sample-lesson" href={s.url}>{s.source}</Link>
      </div>
    </li>)}</ol>
    <Link className="link" href={entryPath(course.id)}>Open the prerequisite check</Link>
  </section>
}

function WeeklyWork({finish}:{finish:NonNullable<Selection['finish']>}){
  const {week,title,items,model}=finish
  return <section id="finish-week" className="head-rule stack" aria-labelledby="this-week">
    <div className="stack-tight">
      <span className="mini">Week {week} / {title}</span>
      <h2 id="this-week">Finish this week</h2>
      <p>{items.length?'You’ve tried the short questions. Choose a longer task while the setup is fresh. You can still move ahead.':
        'You’ve visited each part of this week. Check your reasoning against the assignment before moving on.'}</p>
    </div>
    {!!items.length&&<ol className="sample-list">{items.map(({action,path,reason})=><li key={path}>
      <div className="stack-tight"><Link href={path}><strong>{action}</strong></Link><small>{reason}</small></div>
    </li>)}</ol>}
    {model&&<div className="inkline stack-tight"><strong>Explain your model</strong><p>{model}</p>
      <small>Use this as a check on your written argument. It carries no automatic mark.</small>
    </div>}
  </section>
}

function PaperCheck({day,today}:{day:number,today:number}){
  return <small>{day<=today?'Ready to repeat':'Repeat on '+calendarLabel(day)} · Try the original question on paper first. A repeat leaves the first mark in place.</small>
}

function Earlier({result:r,today}:{result:Selection['others'][number],today:number}){
  return <div className="stack-tight earlier-result">
    <strong>{r.label}</strong><p>{r.reason}</p>
    {r.repeatDay!==undefined&&<PaperCheck day={r.repeatDay} today={today}/>}
    <div className="actions">
      <Link href={r.path}>{r.action}</Link>
      {r.again&&<Link href={r.again.path}>{r.again.label}</Link>}
    </div>
  </div>
}

function save(book:CourseRecord,selection:Selection){
  const url=URL.createObjectURL(new Blob([goalSummary(book,selection)],{type:'text/plain;charset=utf-8'}))
  const link=document.createElement('a')
  link.href=url
  link.download='study-plan-'+book.c.id+'.txt'
  link.click()
  window.setTimeout(()=>URL.revokeObjectURL(url),60000)
}

export default function StudyPlan({course,week}:{course:Course,week?:string}){
  const db=useVault()
  const ids=useRoute().query.getAll('practice')
  const method=ids.length===1&&methods.find(m=>m.course===course.id&&m.editions.includes(ids[0]))
  // A bookmark alone cannot open an unseen application on another profile.
  if(method&&db.get(field(method,ids[0],'opened'))&&!history(course.id).active.length){
    return <Suspense fallback={<Loader label="Opening the application…"/>}>
      <Practice key={ids[0]} method={method} edition={ids[0]} goal={week}/>
    </Suspense>
  }
  return <Plan course={course} week={week}/>
}

function Plan({course,week}:{course:Course,week?:string}){
  const {book,selection,loading,retry}=useAdvice(course,week)
  const {goal,primary,alternate,signal,others,samples,working,start,missing}=selection
  const first=!working&&!goal
  const lead=first?start:primary
  const other=first?primary:alternate
  return <article className="page degree flow advising">
    <header className="stack">
      <div className="between">
        <Back href={href(course.id)}>Course syllabus</Back>
        <Link href={recordPath(course.id)}>Course record</Link>
      </div>
      <Tag>Study plan / Term {course.term}{goal?' / Week '+goal.row.id:''}</Tag>
      <h1>{course.title}</h1>
      <Aim key={course.id+week} course={course} week={week}/>
    </header>
    <div className="advice-columns">
      <div className="flow">
        <section className="head-rule stack advice-action" aria-labelledby="advice-next" aria-busy={loading}>
          <span className="mini">{goal?'Your destination · Week '+goal.row.id:'Suggested next step'}</span>
          {loading?<h2 id="advice-next" role="status">Checking saved work…</h2>:<>
          <h2 id="advice-next">{goal&&primary.path===goal.path?goal.row.title:lead.action}</h2>
          {signal&&<strong>{signal.label}</strong>}
          <p>{lead.reason}</p>
          {signal?.repeatDay!==undefined&&<PaperCheck day={signal.repeatDay} today={book.today}/>}
          <div className="actions"><Action href={lead.path}>{first?'Try the first question':signal?.source==='set'?'Open worked examples':signal?.source==='formula'?'Open the derivation':signal?'Open the lesson':lead.action}</Action>
            {signal?.again&&<Link href={signal.again.path}>{signal.again.label}</Link>}
            {other&&other.path!==lead.path&&other.path!==signal?.again?.path&&<Link href={other.path}>{other.action}</Link>}
          </div>
          </>}
          {missing&&<div className="stack-tight"><p>Some saved work could not be checked against its original questions. It has been left out of this plan.</p>
            <button type="button" className="link" onClick={retry}>Check again</button></div>}
        </section>
        {selection.finish&&<WeeklyWork finish={selection.finish}/>}
        <Applications results={selection.methods} goal={goal?.row.id}/>
        {!!others.length&&<section id="revisit" className="head-rule stack">
          <h2>More to revisit</h2>
          <p>These methods still need a check. A different problem in the same week may test another skill.</p>
          {others.slice(0,3).map(r=><Earlier result={r} today={book.today} key={r.key}/>)}
          {others.length>3&&<Fold title={'Show '+(others.length-3)+' more'}>
            <div className="stack">{others.slice(3).map(r=><Earlier result={r} today={book.today} key={r.key}/>)}</div>
          </Fold>}
        </section>}
        <PriorCourses course={course} choice={selection}/>
      </div>
      <aside className="flow" aria-label="Plan details">
        {samples.length>0&&<StartingSkills course={course} choice={selection} today={book.today}/>}
        <section className="head-rule stack">
          <h2>Keep your place</h2>
          <p>Bookmark this page to return to {goal?'week '+goal.row.id:'the current course'}. The link contains your destination. Recommendations use the profile that opens it.</p>
          {goal&&<Link href={href(course.id,goal.row.id)}>Go straight to week {goal.row.id}</Link>}
          <Link href={termUrl(course.term,Number(goal?.row.id??1))}>Open the term timetable</Link>
          <button type="button" disabled={loading} className="link" onClick={()=>save(book,selection)}><Download size={16} aria-hidden/> Download plan</button>
        </section>
      </aside>
    </div>
  </article>
}
