import {lazy,Suspense,useEffect,useMemo,useState} from 'react'
import {ArrowRight,ArrowUpRight} from 'lucide-react'
import {Back,Tag,Action,Loader} from '../ui/base'
import {useVault} from '../core/vault'
import {Link} from '../core/route'
import {courses,findCourse,href,weekId,terms,openingWeeks,weeksInTerm,type Course} from './catalog'
import {problemKey,workbookKey,type WeekEntry,type Work} from './mark'
import {weeks} from './editions'
import './course.css'

const listed=(id:string)=>weeks.filter(row=>row.course===id)
const available=(id:string)=>listed(id).length
const label=(n:number)=>n===0?'Planned':n===weeksInTerm?'14 weeks open':n===1?'Week 1 open':'Weeks 1–'+n+' open'

function Revision({row}:{row:WeekEntry}){
  const db=useVault()
  const count=row.problems.filter((_,i)=>db.get<Work>(problemKey(row,i))?.tries).length
  const notes=db.get<string>(workbookKey(row.course,row.id,'notes'))
  return <small>{count?count+' of '+row.problems.length+' problems tried':row.problems.length+' problems'} · {notes?.trim()?'Assignment started':'Take-home assignment'}</small>
}
function Outline({course:c}:{course:Course}){
  const rows=listed(c.id),syllabus=openingWeeks[c.id]
  return <article className="page degree flow">
    <Back href="/courses">All courses</Back>
    <div className="stack">
      <Tag>Term {c.term} / {label(rows.length)}</Tag>
      <h1>{c.title}</h1>
      <p className="lead">{c.question}</p>
      {c.prerequisites.length>0&&<p className="actions">Before this course {c.prerequisites.map(id=><Link key={id} href={href(id)}>{findCourse(id)?.title}</Link>)}</p>}
    </div>
    <div className="degree-spread">
      <aside className="head-rule stack">
        <h2>How to study</h2>
        <p>Read the question, sketch a model on paper and try the first example before opening the steps. Save your reasoning with the assignment.</p>
        <p className="caption">A week groups several study sessions. Each open week includes readings, examples, practice and an application.</p>
        <Link href="/math">Review the math</Link>
        {c.id==='calc2'&&<Link href="/courses/physics1">Study Physics I alongside</Link>}
        {c.id==='physics1'&&<Link href="/courses/calc2">Study Calculus II alongside</Link>}
      </aside>
      <section className="head-rule stack">
        <h2>Weekly syllabus</h2>
        {syllabus||rows.length?<ol className="term-list">{Array.from({length:weeksInTerm},(_,i)=>{
          const row=rows[i]
          return <li key={i}>{row?<Link href={href(c.id,row.id)} className="term-line">
            <span className="mono">{row.id}</span>
            <span className="stack-tight"><strong>{row.title}</strong><span>{row.question}</span><Revision row={row}/></span>
            <ArrowRight size={19}/>
          </Link>:<div className="term-line caption"><span className="mono">{weekId(i)}</span><span>{syllabus?.[i]??'Week '+(i+1)}</span><small>Planned</small></div>}</li>
        })}</ol>:<p>This course is in preparation. You can study the open weeks from the course index.</p>}
      </section>
    </div>
  </article>
}

function Sequence(){
  const [term,search]=useState('')
  const q=term.trim().toLowerCase()
  const found=courses.filter(c=>[c.title,c.question,...(openingWeeks[c.id]??[]),...listed(c.id).map(w=>w.title)].some(v=>v.toLowerCase().includes(q)))
  const [a,b]=courses
  return <div className="page flow degree">
    <Back href="/learn">Workshop lessons</Back>
    <header className="stack">
      <Tag>Mechanical engineering / Undergraduate coursework</Tag>
      <h1>From calculus to <em>capstone</em></h1>
      <p className="lead">Study Calculus II and Physics I side by side. Start with motion on a straight track, then build toward the design and testing of a complete machine.</p>
    </header>
    <section aria-label="Start here" className="opening-pair">{[a,b].map(c=>{
      const row=listed(c.id)[0]
      return <div key={c.id} className="head-rule stack">
        <div className="between"><span className="mini">Term 1</span><small>{label(available(c.id))}</small></div>
        <h2>{c.title}</h2>
        {row&&<><p>{row.question}</p><div className="actions"><Action href={href(c.id,row.id)}>{row.title}</Action>
          <Link href={href(c.id)} aria-label={c.title+' syllabus'}>Syllabus</Link></div></>}
      </div>
    })}</section>
    <p className="inkline">Need a reminder about derivatives or definite integrals? Start with the <Link href="/learn/foundations">optional foundations</Link>. The <Link href="/learn">48 workshop lessons</Link> are available throughout.</p>
    <div className="degree-spread">
      <aside className="stack head-rule">
        <Tag>Eight terms</Tag><h2>Course index</h2>
        <p>{weeks.length} weekly {weeks.length===1?'unit is':'units are'} open across {courses.filter(c=>available(c.id)).length} courses. The full plan includes {courses.length} subjects. Planned subjects show where the sequence leads.</p>
        <label className="field">Find a subject<input type="search" placeholder="Heat transfer, Taylor series…" maxLength={100} value={term} onChange={e=>search(e.target.value)}/></label>
        {q&&<small role="status">{found.length} {found.length===1?'subject':'subjects'} found</small>}
        <p className="caption">An independent program for self-study. It carries no university credit. Physical lab work and supervised design reviews need equipment and an instructor.</p>
      </aside>
      <div className="flow">
        {terms.map((title,i)=>{
          const rows=found.filter(c=>c.term===i+1)
          return rows.length>0&&<section className="head-rule stack" key={title}>
            <Tag>Term {i+1}</Tag><h2>{title}</h2>
            <ul className="term-list">{rows.map(c=>{
              const n=available(c.id)
              const contents=<><span className="stack-tight"><strong>{c.title}</strong><small>{c.question}</small></span><small className="mono">{label(n)}</small>{!!n&&<ArrowUpRight size={18}/>}</>
              return <li key={c.id}>{n?<Link className="term-line subject-line" href={href(c.id)}>{contents}</Link>:<div className="term-line subject-line">{contents}</div>}</li>
            })}</ul>
          </section>
        })}
        {!found.length&&<div className="head-rule stack"><p>No subject matches that search. Try a broader term such as “energy”.</p><button className="link" onClick={()=>search('')}>Show the full index</button></div>}
      </div>
    </div>
  </div>
}
function Reader({row}:{row:WeekEntry}){
  const Article=useMemo(()=>lazy(async()=>{
    const [unit,view]=await Promise.all([row.read(),import('./WeekReader')])
    return {default:()=> <view.WeekReader row={row} unit={unit}/>}
  }),[row])
  return <Suspense fallback={<Loader label="Opening coursework…"/>}><Article/></Suspense>
}
export function Courses({id,mode}:{id:string,mode:string}){
  const c=findCourse(id)
  const row=weeks.find(w=>w.course===id&&w.id===mode)
  useEffect(()=>{document.title=[row?.title,c?.title??'Undergraduate coursework','Mechanical Mastery'].filter(Boolean).join(' · ')},[row,c])
  if(!id&&!mode)return <Sequence/>
  if(c&&!mode)return <Outline course={c}/>
  if(row)return <Reader row={row}/>
  return <section className="page narrow stack"><h1>This week isn’t available</h1><p>Only open weeks can be studied in this edition.</p><Action href="/courses">See open courses</Action></section>
}
