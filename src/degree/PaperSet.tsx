import {useRef,useState,useLayoutEffect} from 'react'
import {ArrowRight} from 'lucide-react'
import {Link} from '../core/route'
import {Tag} from '../ui/base'
import {Equation} from '../ui/formula'
import {href,type Course} from './catalog'
import {PrintBlank} from './Worksheet'
import type {WeekEntry} from './mark'
import type {PaperCheck} from './types'
import './paper-set.css'

type Item={week:string,q:PaperCheck}
function Sheet({course,items,answers=false}:{course:Course,items:Item[],answers?:boolean}){
  const name=answers?'Worked notes':'Problems'
  return <article className={'study-print calculation-set'+(answers?' worked-print':'')}>
    {items.map(({week,q},i)=><div className="paper-leaf" key={week}>
      {(answers||i%2===0)&&<>
        <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Term {course.term} / {name} / {answers?i+1:i/2+1}</span></div>
        <h1>{course.title}</h1>
      </>}
      <section>
        <h2>{i+1}. {q.title}</h2>
        <p>{q.ask}</p>
        {answers?<div className="calculation-notes">
          {q.steps.map((s,j)=><div className="paper-step" key={j}>
            <p>{s.text}</p>{s.math&&<Equation value={s.math}/>}
          </div>)}
          <div className="paper-step"><p><strong>Check the result. </strong>{q.verify}</p></div>
        </div>:<div className="study-print-lines" aria-hidden>{Array.from({length:7},(_,i)=><i key={i}/>)}</div>}
        <p className="study-print-return">Week {week} · {href(course.id,week)}#on-paper</p>
      </section>
    </div>)}
  </article>
}

export function PaperSet({course,rows}:{course:Course,rows:WeekEntry[]}){
  const [items,set]=useState<Item[]>()
  const [busy,waiting]=useState(false)
  const [failed,error]=useState(false)
  const actions=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{if(items)actions.current?.querySelector('button')?.focus()},[items])
  async function load(){
    waiting(true)
    error(false)
    try{
      const content=await Promise.all(rows.map(async r=>{
        const {onPaper:q}=await r.read()
        if(!q||q.title!==r.onPaper)throw Error('Question unavailable')
        return {week:r.id,q}
      }))
      set(content)
    }catch{error(true)}finally{waiting(false)}
  }
  return <section id="paper-checks" className="head-rule stack">
    <Tag>Try it on paper</Tag>
    <h2>Four problems to work by hand</h2>
    <p>Try one at a time as you study. Write down the assumptions that make your calculation possible. Then compare your steps with the notes in the lesson.</p>
    <div>{rows.map(row=><Link key={row.id} className="term-line" href={href(course.id,row.id)+'#on-paper'}>
      <span className="mono">Week {row.id}</span>
      <strong>{row.onPaper}</strong><ArrowRight size={18} aria-hidden/>
    </Link>)}</div>
    <div className="actions" ref={actions}>
      {items?<><PrintBlank label="Print four problems"><Sheet items={items} course={course}/></PrintBlank>
        <PrintBlank label="Print worked notes"><Sheet items={items} course={course} answers/></PrintBlank></>:
        <button type="button" className="secondary" onClick={load} disabled={busy}>{busy?'Preparing pages…':failed?'Try again':'Prepare printouts'}</button>}
      <small>Ungraded · Print the questions and notes separately.</small>
    </div>
    {failed&&<p role="alert">One of the lessons couldn’t load. Reconnect and try again, or open a lesson you’ve already read.</p>}
  </section>
}
