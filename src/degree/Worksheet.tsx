import {useEffect,useState,type ReactNode} from 'react'
import {createPortal,flushSync} from 'react-dom'
import {Diagram,type Figures} from './figures/Ink'
import {Measured} from './Measured'
import {ReviewMemo} from './project/drive/Reading'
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
type ProblemHeaders=readonly {subject:string,book?:string}[]
export function PaperProblems({tasks,prefix,figures,headers}:{figures?:Figures,tasks:(Exercise|undefined)[],prefix?:string,headers?:ProblemHeaders}){
  return <>{tasks.map((task,i)=>task&&<section key={i} data-binding={headers?.[i]?.book}>
    <h2>{prefix?prefix+(i+1)+' · '+(task.kind==='number'?task.label:'Decision'):'Problem '+(i+1)}
      {headers?.[i]&&' · '+headers[i].subject}</h2>
    <p><Measured text={task.prompt}/></p>
    <Diagram print item={figures?.[`problem-${i+1}`]} folio={'Fig. P'+(i+1)}/>
    {task.math&&<Equation value={task.math}/>}
    {task.kind==='choice'?<ol type="A">{displayed(task).map(({option:o})=><li key={o.text}>{o.text}</li>)}</ol>:
      <div className="study-print-entry">{task.label}{task.discrete?' · exact':''}<span/>{task.unit==='count'?'':task.unit==='coulomb'?'C':task.unit}</div>}
    <div className="study-print-lines" aria-hidden="true"><i/><i/>{task.math&&<i/>}</div>
  </section>)}</>
}
function BlankSheet({course,week}:Props){
  const a=week.assignment
  // Keep long briefs, their figures and the return address together.
  const plate=week.figures?.assignment
  const length=[a.title,a.brief,...a.deliverables].join(' ').length
  // A portrait drawing can fill more than three inches at print width.
  const tall=plate&&plate.height>.9*(plate.width??420)
  const space=plate&&length>1350?4:tall&&length>950?6:9
  return <article className="study-print" data-long={week.practice.length>=5||undefined}>
    <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Term {course.term} / Week {week.id}</span></div>
    <p className="study-print-course">{course.title}</p>
    <h1>{week.title}</h1>
    <p>Show the assumptions, units and one check on each result. Explain each choice.</p>
    <PaperProblems tasks={week.practice} figures={week.figures}/>
    <section data-full-brief={space===4||undefined}>
      <p className="study-print-course">Take-home assignment</p>
      <h2>{a.title}</h2>
      <p>{a.brief}</p>
      <Diagram print item={week.figures?.assignment} folio="Assignment"/>
      <ReviewMemo unit={week}/>
      <ol>{a.deliverables.map(d=><li key={d}>{d}</li>)}</ol>
      <div className="study-print-lines" aria-hidden="true">{Array.from({length:space},(_,i)=><i key={i}/>)}</div>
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
