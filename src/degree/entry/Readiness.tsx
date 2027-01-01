import {lazy,Suspense,useEffect,useMemo,useState} from 'react'
import {Download} from 'lucide-react'
import {useMedia,useVault} from '../../core/vault'
import {Action,Back,Fold,Loader,Tag} from '../../ui/base'
import {go,Link,useRoute} from '../../core/route'
import {findCourse,href,type Course} from '../catalog'
import {PaperProblems,PrintBlank} from '../Worksheet'
import {StartingPoint} from './Preparation'
import {assignmentFor} from './assignment'
import {EarlierCheck} from './archive/Archive'
import {AssignedReading,Question,Refresher} from './Question'
import {descriptions,entryLink,entryKey,entryPath,report,studyPlan,
  type Response,type SubjectCheck,type Report,type Stage} from './record'
import type {Entry} from './types'
import './entry.css'

function Worksheet({course,entries}:{course:Course,entries:Entry[]}){
  return <PrintBlank><article className="study-print readiness-print">
    {[0,1].map(j=><div key={j}>
      <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Term {course.term} / Prerequisites</span></div>
      <p className="study-print-course">{course.title}</p>
      <h1>{j?'Follow-up questions':'Prerequisite check'}</h1>
      <p>{j?'Put the examples away. Show how your reasoning changes in each new situation.':'Show the steps, include units and mark any answers you’re unsure about.'}</p>
      <PaperProblems tasks={entries.map(r=>r.checks[j])}
        figures={Object.fromEntries(entries.map((r,i)=>['problem-'+(i+1),r.drawings?.[j?'b':'a']]))}/>
      <p className="study-print-return">Review your answers in Mechanical Mastery · {entryPath(course.id)}</p>
    </div>)}
  </article></PrintBlank>
}

function planFile(course:Course,rows:Report[]){
  const url=URL.createObjectURL(new Blob([studyPlan(course.title,rows,assignmentFor)],{type:'text/plain;charset=utf-8'}))
  const link=document.createElement('a')
  link.href=url
  link.download='prerequisites-'+course.id+'.txt'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(url),60000)
}

function ReviewList({course,rows}:{course:Course,rows:Report[]}){
  return <section id="review" className="head-rule stack">
    <h2>What to review</h2>
    <p>These questions sample three starting skills. A follow-up shows what you can do after feedback. Try the method from memory on a later assignment to see what you remember.</p>
    {rows.map(({entry,initial,followup,advice},i)=><section key={entry.skill} className="head-rule stack-tight">
      <h3>{entry.skill}</h3>
      <p>{advice}</p>
      <div className="actions">
        <Link href={entryLink(course.id,i)}>First question · {descriptions[initial]}</Link>
        {initial!=='open'&&<Link href={entryLink(course.id,i,'followup')}>Follow-up · {descriptions[followup]}</Link>}
      </div>
      {initial!=='open'&&<>
        {entry.repair.preparation?.map(p=>p.opening&&<Link key={p.title} href={p.opening.path}>Warm-up · {p.title}</Link>)}
        <Link href={entry.repair.url}>{entry.repair.related??'Review · '+entry.repair.title}</Link>
        <AssignedReading url={entry.repair.url}/>
      </>}
    </section>)}
    <div className="actions">
      <Action href={href(course.id,'01')}>Open week 1</Action>
      <button type="button" className="link" onClick={()=>planFile(course,rows)}><Download size={16} aria-hidden/>Download study plan</button>
    </div>
  </section>
}

function Reader({row,entries}:{row:SubjectCheck,entries:Entry[]}){
  const db=useVault()
  const {query}=useRoute()
  const course=findCourse(row.course)!
  const narrow=useMedia('(max-width:840px)')
  const rows=entries.map((entry,i)=>report(entry,
    db.get<Response>(entryKey(row,i,'initial','answer')),
    db.get<Response>(entryKey(row,i,'followup','answer'))))
  const count=rows.filter(r=>r.first).length
  // Keep the active question in view after submitting. The next fresh visit
  // resumes with the first unrecorded skill unless a specific one is linked.
  const [start]=useState(()=>Math.max(0,rows.findIndex(r=>!r.first)))
  const target=Number(query.get('skill'))-1
  const i=Number.isInteger(target)&&rows[target]?target:start
  const {entry,first,second,advice}=rows[i]
  const stage:Stage=query.get('try')==='2'&&first?'followup':'initial'
  const askedForSecond=query.get('try')==='2'
  useEffect(()=>{
    // A bookmarked follow-up may open on a profile without the corresponding
    // first attempt. Normalize that link before the learner records an answer.
    if(askedForSecond&&!first)go(entryLink(course.id,i),true)
  },[askedForSecond,first,i,course.id])
  const reply=stage==='initial'?first:second
  const next=rows.map((_,j)=>(i+j+1)%rows.length).find(j=>!rows[j].first)
  const contents=<nav aria-label="Starting skills" className="stack-tight entry-nav">
    {rows.map(({entry,initial},j)=><Link key={j} href={entryLink(course.id,j)} aria-current={j===i?'step':undefined}>
      <strong>{j+1} · {entry.skill}</strong><small>{descriptions[initial]}</small>
    </Link>)}
    {count>0&&<Link href="#review">What to review</Link>}
  </nav>
  return <article className="page flow degree reader readiness">
    <header className="stack">
      <Back href={href(course.id)}>Course syllabus</Back>
      <Tag>Term {course.term} / {course.title}</Tag>
      <h1>Prerequisite check</h1>
      <p className="lead">Try three questions from memory. Review a worked example, then try a fresh problem.</p>
      <StartingPoint course={course.id}/>
      <div className="actions"><Link href={href(course.id,'01')}>Go straight to week 1</Link>
        <Worksheet course={course} entries={entries}/>
      </div>
    </header>
    <div className="degree-spread">
      <aside className="head-rule stack">
        {narrow?<Fold title={'Skills · '+count+' of 3 recorded'}>{contents}</Fold>:<>
          <h2>Starting skills</h2><small>{count} of 3 recorded</small>{contents}
        </>}
      </aside>
      <div className="flow">
        <section key={row.skills[i].edition+stage} id="check" className="stack head-rule">
          <Tag>Skill {i+1} of 3 / {stage==='initial'?'First question':'Follow-up'}</Tag>
          <h2>{entry.skill}</h2>
          <EarlierCheck row={row} index={i}/>
          <Question row={row} i={i} stage={stage} entry={entry} reply={reply}/>
          {reply&&<>
            <p>{advice}</p>
            <Refresher repair={entry.repair}/>
            <div className="actions">
              {stage==='initial'?<Action href={entryLink(course.id,i,'followup')}>{second?'Review follow-up':'Try the follow-up'}</Action>:
                <Link href={entryLink(course.id,i)}>Review first answer</Link>}
              {next!==undefined?<Link href={entryLink(course.id,next)}>Next skill · {next+1}</Link>:
                <Link href="#review">See study plan</Link>}
            </div>
          </>}
        </section>
        {count>0&&<ReviewList course={course} rows={rows}/>}
      </div>
    </div>
  </article>
}

export default function Readiness({row}:{row:SubjectCheck}){
  const Page=useMemo(()=>lazy(async()=>{
    const entries=await row.read()
    return {default:()=> <Reader row={row} entries={entries}/>}
  }),[row])
  return <Suspense fallback={<Loader label="Opening questions…"/>}><Page/></Suspense>
}
