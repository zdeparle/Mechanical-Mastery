import {useId,useState,type ComponentType} from 'react'
import {answerGuide,evaluate} from '../mark'
import type {Step,Preparation} from '../types'
import {Diagram} from '../figures/Ink'
import {Link,useRoute} from '../../core/route'
import {entryLink,entryPath} from './record'

export function StartingPoint({course}:{course:string}){
  if(course==='calc2')return <p>Begin Calculus II alongside Physics I. If a rule has faded, open its warm-up below the worked refresher or at the start of week 1.</p>
  if(course==='physics1')return <p>Take Mechanics alongside Calculus II. Week 1 includes short practice on slopes and signed changes. Physics II follows Multivariable calculus in term 3.</p>
  if(course==='physics2')return <p>This term 3 course follows Mechanics and Multivariable calculus. Before starting fields, try the line-charge calculation under skill 3 or in week 1.</p>
  return null
}

/** A disposable calculation, separate from the stored prerequisite check.
 * Changing to a new question discards only this scratch answer. */
function Practice({q}:{q:Preparation['practice']}){
  const id=useId()
  const [value,set]=useState('')
  const [response,report]=useState<ReturnType<typeof evaluate>>()
  return <form className="stack-tight" onSubmit={e=>{e.preventDefault();report(evaluate(q,value))}}>
    <p id={id+'-ask'}><strong>Your turn. </strong>{q.prompt}</p>
    <label className="field">{q.label}{q.unit?' ('+q.unit+')':''}
      <input type="text" autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={100} value={value}
        aria-invalid={response?.state==='invalid'||undefined}
        aria-describedby={id+'-ask '+id+'-help '+id+'-result'}
        onChange={e=>{set(e.target.value);report(undefined)}}/>
    </label>
    <small id={id+'-help'}>{answerGuide(q)} This practice answer is ungraded and unsaved.</small>
    <div className="actions"><button type="submit" className="link">Check the warm-up</button></div>
    <div role="status" id={id+'-result'}>{response&&<p className="inkline">
      {response.state==='correct'?'Correct. '+q.check:response.state==='miss'?'Try again. '+q.hint:response.note}
    </p>}</div>
  </form>
}

type WarmProps={items?:Preparation[],Steps:ComponentType<{rows:Step[]}>,live?:boolean,weekly?:boolean}

export function WarmUps(props:WarmProps){
  return props.items?.length?<PracticeGroup {...props}/>:null
}

function PracticeGroup({items,Steps,live,weekly}:WarmProps){
  const {hash}=useRoute()
  return items?.map(({title,example,figure,practice:q,opening})=>{
    const id=weekly&&opening?'warm-up-'+opening.slug:undefined
    return <details key={title} className="fold" open={!!id&&hash==='#'+id||undefined}>
      <summary id={id}>Warm-up · {title}</summary>
      <div className="stack">
        <Diagram item={figure} folio="Setup"/>
        <Steps rows={example}/>
        {live?<Practice q={q}/>:<p><strong>Your turn. </strong>{q.prompt}</p>}
        <details className="fold">
          <summary>Compare your reasoning</summary>
          <Steps rows={q.solution}/>
          <p>{q.check}</p>
        </details>
        {weekly&&opening&&<Link href={live?entryLink(opening.course,opening.skill-1,'followup'):
          entryPath(opening.course)+'#skill-'+opening.skill}>Open prerequisite check · Skill {opening.skill}</Link>}
      </div>
    </details>
  })
}
