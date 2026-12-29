import {useEffect,useState,type ReactNode} from 'react'
import {createPortal,flushSync} from 'react-dom'
import {displayed} from './choices'
import {ReferenceSheet} from './project/Requirements'
import {isDesign} from './project/brief'
import {Printer} from 'lucide-react'
import type {Exercise,Week} from './types'
import type {Course} from './catalog'
import {Equation} from '../ui/formula'

type Props={course:Course,week:Week}

// Build the printable document from public prompts. Never copy the live form,
// which may contain notes, selected answers, grading and revealed solutions.
export function PaperProblems({tasks,prefix}:{tasks:(Exercise|undefined)[],prefix?:string}){
  return <>{tasks.map((task,i)=>task&&<section key={i}>
    <h2>{prefix?prefix+(i+1)+' · '+(task.kind==='number'?task.label:'Decision'):'Problem '+(i+1)}</h2>
    <p>{task.prompt}</p>
    {task.math&&<Equation value={task.math}/>}
    {task.kind==='choice'?<ol type="A">{displayed(task).map(({option:o})=><li key={o.text}>{o.text}</li>)}</ol>:
      <div className="study-print-entry">{task.label}{task.discrete?' · exact':''}<span/>{task.unit==='count'?'':task.unit==='coulomb'?'C':task.unit}</div>}
    <div className="study-print-lines" aria-hidden="true"><i/><i/>{task.math&&<i/>}</div>
  </section>)}</>
}
function BlankSheet({course,week}:Props){
  const a=week.assignment
  return <article className="study-print" data-long={week.practice.length>=5||undefined}>
    <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Term {course.term} / Week {week.id}</span></div>
    <p className="study-print-course">{course.title}</p>
    <h1>{week.title}</h1>
    <p>Show the assumptions, units and one check on each result. Explain each choice.</p>
    <PaperProblems tasks={week.practice}/>
    <section>
      <p className="study-print-course">Take-home assignment</p>
      <h2>{a.title}</h2>
      <p>{a.brief}</p>
      <ol>{a.deliverables.map(d=><li key={d}>{d}</li>)}</ol>
      <div className="study-print-lines" aria-hidden="true">{Array.from({length:9},(_,i)=><i key={i}/>)}</div>
      <p className="study-print-return">Check your work in Mechanical Mastery · /courses/{course.id}/{week.id}</p>
    </section>
    {isDesign(course.id)&&<ReferenceSheet/>}
  </article>
}

export function Worksheet(props:Props){
  return <PrintBlank><BlankSheet {...props}/></PrintBlank>
}

export function PrintBlank({children,label='Print blank worksheet'}:{children:ReactNode,label?:string}){
  const [printing,setPrinting]=useState(false)
  useEffect(()=>{
    const done=()=>setPrinting(false)
    window.addEventListener('afterprint',done)
    return ()=>window.removeEventListener('afterprint',done)
  },[])
  function print(){
    flushSync(()=>setPrinting(true))
    window.print()
  }
  return <>
    <button type="button" className="link worksheet-button" onClick={print}><Printer size={17} aria-hidden/> {label}</button>
    {printing&&createPortal(children,document.body)}
  </>
}
