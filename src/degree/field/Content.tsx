import type {ReactNode} from 'react'
import {findCourse} from '../catalog'
import {labels,amount} from './labels'
import type {Activity,ActivitySheet,Column} from './analysis'
import {measure,numberText,runRule,target,verdict} from './record'
import {sources} from './progress'
import {review} from './review'

export const columnLabel=(c:Column)=>c.name+' ('+c.unit+')'
export function range(c:Column){
  if(c.min===c.max)return 'Fixed at '+numberText(c.min)
  return numberText(c.min)+' to '+numberText(c.max)+(c.step?' in steps of '+numberText(c.step):'')
}
export function Setup({a,rig}:{a:Activity,rig?:ReactNode}){
  return <div className="stack">
    <p>{a.collect}</p>
    {a.origin==='simulation'&&<div className="inkline stack-tight">
      <strong>Before taking a reading</strong><p>{runRule}</p>{rig}
      <small>These numbers come from a model. Replaying the same settings gives the same evidence.</small>
    </div>}
    <p><strong>Hold fixed. </strong>{a.hold}</p>
    <p><strong>Calculate one row by hand. </strong>{a.calculate}</p>
  </div>
}
export function Conditions({a}:{a:Activity}){
  return <dl className="fn-limits">{a.columns.map(c=><div key={c.name}>
    <dt>{columnLabel(c)}</dt><dd>{range(c)}</dd>
  </div>)}</dl>
}
export function Grid({a,cells,caption}:{a:Activity,cells?:string[][],caption:string}){
  return <table className="fn-table">
    <caption>{caption}</caption>
    <thead><tr><th scope="col">Row</th>{a.columns.map(c=><th scope="col" key={c.name}>{columnLabel(c)}</th>)}</tr></thead>
    <tbody>{Array.from({length:a.size},(_,i)=><tr key={i}>
      <th scope="row">{i+1}</th>{a.columns.map((c,j)=><td key={c.name} data-label={columnLabel(c)}>{cells?.[i][j]??(c.min===c.max?numberText(c.min):'')}</td>)}
    </tr>)}</tbody>
  </table>
}
export function Results({a,result}:{a:Activity,result:ReturnType<typeof review>}){
  const {calculation:c,notes}=result
  const method=labels(a)
  const decision=notes.length===0
  const singleClass=a.analysis==='screen'&&c.outcome==='open'
  const edge=c.result.some(x=>numberText(x)===numberText(a.limit)&&x!==a.limit)
  return <div className="stack fn-result">
    <div className="fn-ruling">
      <b>{verdict(result)}</b><span>{method.target} · {measure(a,c)}</span>
      {edge&&<small>The displayed result rounds to the limit. The comparison uses the entered decimals before rounding.</small>}
    </div>
    {notes.length>0&&<div className="stack-tight fn-checks">
      <p>Check the conditions before using this result.</p>
      <ul>{notes.map(s=><li key={s}>{s}</li>)}</ul>
    </div>}
    <table className="fn-table fn-values">
      <caption>{method.name} · {method.unit}</caption>
      <thead><tr><th scope="col">Row</th>{method.row.map(label=><th scope="col" key={label}>{label}</th>)}</tr></thead>
      <tbody>{c.readings.map((row,i)=><tr key={i}><th scope="row">{i+1}</th>
        {row.map((x,j)=><td key={j}>{numberText(x)}{a.analysis==='screen'&&(x===0?' · Agreement':x<0?' · Miss':' · False call')}</td>)}
      </tr>)}</tbody>
    </table>
    {a.analysis==='screen'&&<p>Misses · {c.stats.misses} of {c.stats.positives} positives. False calls · {c.stats.falseCalls} of {c.stats.negatives} negatives.</p>}
    {a.analysis==='spread'&&<p>Smallest reading · {numberText(c.stats.minimum)} {amount(c.stats.minimum,method.unit)}. Largest · {numberText(c.stats.maximum)} {amount(c.stats.maximum,method.unit)}. Mean · {numberText(c.stats.mean)} {amount(c.stats.mean,method.unit)}.</p>}
    {singleClass&&<p>No disagreement appears in this set. One class is missing, so the decision is still open.</p>}
    {decision&&c.outcome==='open'&&a.analysis==='bound'&&<p>The interval spans the limit. A narrower bound could settle the question.</p>}
    {decision&&<p>{a.interpret}</p>}
  </div>
}

export function Sample({sheet}:{sheet:ActivitySheet}){
  const {activity:a,example:e}=sheet
  return <details className="fn-sample stack-tight">
    <summary>Study a synthetic example</summary>
    <div className="stack">
      <p>These figures illustrate the method. They stay separate from your tables.</p>
      <Grid a={a} cells={e.rows.map(row=>row.map(numberText))} caption="Synthetic readings"/>
      <Results a={a} result={review(a,e.rows)}/>
      <p>{e.note}</p>
    </div>
  </details>
}

export const predictionPrompt='Which condition do you expect to matter most, and why?'
export const defensePrompt='What did these rows establish? Cite a number, describe your independent check and identify one assumption that could reverse your decision.'
export const followPrompt='What changed, what did you predict and what did the new evidence show?'

export function Paper({a}:{a:Activity}){
  return <article className="study-print fn-print">
    <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Week {a.week} / Field notes 1 of 2</span></div>
    <p className="study-print-course">{sources[a.origin]} · {findCourse(a.course)!.title}</p>
    <h1>{a.title}</h1>
    <p>{a.decision}</p><p><b>{target(a)}</b></p>
    <section>
      <h2>Plan the test</h2>
      <p>{predictionPrompt}</p>
      <div className="study-print-lines"><i/><i/></div>
      <p>{a.collect}</p>
      {a.rig&&<p><b>{a.rig}</b> · {runRule}</p>}
      <p><strong>Hold fixed. </strong>{a.hold}</p>
      <p><strong>Calculate one row by hand. </strong>{a.calculate}</p>
      <Conditions a={a}/>
    </section>
    <section>
      <h2>Keep the same conditions</h2>
      <Grid a={a} caption="Set A"/>
      <Grid a={a} caption="Set B · Optional repeat"/>
    </section>
    <section className="fn-second">
      <div className="study-print-line"><strong>{a.title}</strong><span>Field notes 2 of 2</span></div>
      <h2>Check the calculation</h2>
      <p>{a.calculate}</p><p>{target(a)}</p><p>{a.interpret}</p>
      <div className="study-print-lines">{Array.from({length:5},(_,i)=><i key={i}/>)}</div>
    </section>
    <section>
      <h2>Defend the decision</h2>
      <p>{a.course==='physics1'&&<strong>After comparing the rows. </strong>}{a.check}</p><p>{defensePrompt}</p>
      <div className="study-print-lines">{Array.from({length:5},(_,i)=><i key={i}/>)}</div>
    </section>
    <section>
      <h2>Change one condition</h2>
      <p>{a.repeat}</p><p>{followPrompt}</p>
      <div className="study-print-lines">{Array.from({length:5},(_,i)=><i key={i}/>)}</div>
      <p>{a.limitation}</p>
      <p className="study-print-return">/courses/{a.course}/field-notes</p>
    </section>
  </article>
}
