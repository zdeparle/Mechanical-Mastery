import {useId} from 'react'
import {entryDraftLimit,lengthIssue,type EntryIssue} from '../core/entryReview'
import {selectedSetting} from '../bank/grade'
import {simulate,answerText} from '../bank'
import type {Item,Answer,Field,Figure} from '../bank'
import type {Attempt} from '../core/study'
import {readable,Link} from '../core/route'
import {wrenchDrawing} from '../rigs/stand'
import {Plate,accent,ink,mint} from '../rigs/plate'
import {Canvas,Fold,Slider} from './base'
import {workshopSources} from './workshopSources'
import {AnswerFigure} from './answerFigures'
import {Diagram} from '../degree/figures/Ink'
import {practicePlate} from './practicePlate'
import {ObservationPlot} from './observationPlot'
import './problem.css'

export const statusText=(a:Attempt)=>a.reveal?'Solution shown':a.unsure?'Marked unsure':a.grade.status==='invalid'?'Incomplete entry':a.grade.status==='unanswered'?'Unanswered':a.grade.status==='partial'?'Partly correct':a.grade.correct?a.confidence==='guess'?'Correct guess':'Correct':'Incorrect'
export function EvidenceFigure({figure:f,after=false}:{figure?:Figure,after?:boolean}){
  if(!f)return null
  if(f.kind==='wrench')return <figure className="stack-tight">
    <div className="handle surface"><Canvas label={f.alt} draw={(ctx,w,h)=>{
      const p=new Plate(ctx,w,h,{}),a=f.angle*Math.PI/180,s=Math.sin(a),u=Math.cos(a)
      const O=142,L=1450*f.length,x=O+L,y=233
      wrenchDrawing(p,O,y,x)
      p.arrow(x,y,x+182*u,y-182*s,'load')
      p.value(f.force+' N  /  '+f.angle+'°',125,65,ink,35,'left')
      p.dim(O,462,x,462,f.length+' m')
      if(after){
        const dx=x-L*u*u,dy=y+L*u*s
        p.line(dx-40*u,dy+40*s,x,y,accent,3,[8,8])
        p.line(O,y,dx,dy,mint,6)
        p.at(dx,dy,-a,()=>p.path([[0,-19],[19,-19],[19,0]],mint,3))
      }
    }}/></div>
    <figcaption className="caption">{after?'From the pivot, the solid construction line meets the dashed line of pull at a right angle.':f.alt}</figcaption>
  </figure>
  const lines=f.kind==='plot'?f.points:f.rows
  const headers=f.kind==='plot'?[f.x,f.y]:f.headers
  const readings=<div className="scroll" tabIndex={0} role="region" aria-label="Problem data"><table>
    <thead><tr>{headers.map((h,j)=><th key={j}>{h}</th>)}</tr></thead>
    <tbody>{lines.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody>
  </table></div>
  const plate=f.kind==='table'?practicePlate(f):undefined
  if(plate)return <div className="practice-reading">
    <Diagram item={plate} folio="Problem drawing"/>
    <details><summary>Read the measurements</summary>{readings}</details>
  </div>
  return <figure className="stack-tight"><figcaption>{f.alt}</figcaption>
    {f.kind==='plot'?<div className="observation-data"><ObservationPlot figure={f}/>{readings}</div>:readings}
  </figure>
}
function Tolerance({field:f,id}:{field:Field,id:string}){
  if((f.unit==='bolts'||f.unit==='counts')&&f.rel===0&&f.abs===0)
    return <small id={id}>Enter a whole number of {f.unit==='bolts'?'bolts':'encoder counts'}.</small>
  if(f.boundary==='exact-v1')return <small id={id}>Give the exact result. For a repeating unit conversion, keep at least 12 significant digits.</small>
  if(f.boundary)return <small id={id}>Estimate the {f.boundary==='minimum-v1'?'minimum':'maximum'} within ±{readable(f.rel*100,5)}%. This allowance applies only to the calculation.</small>
  return <small id={id}>Tolerance ±{f.abs} {f.unit}{f.rel?' or '+readable(f.rel*100,5)+'%, whichever is larger':''}</small>
}
function Quantity({field:f,value,set,label,problem,station}:{field:Field,value:string,set:(s:string)=>void,label?:string,problem?:string,station?:{x:number,note:string}}){
  problem=lengthIssue(value)??problem
  const id=useId(),note=station?.note??id+'-tolerance',error=problem?id+'-error':undefined
  const name=(label??f.label)+(f.unit?' ('+f.unit+')':'')
  return <div className="field">
    <label htmlFor={id}>{station?<><span aria-hidden="true">{station.x}</span><span className="sr">{name}</span></>:name}</label>
    {problem&&<small className="oxide" role="alert" id={error}>{problem}</small>}
    <input id={id} aria-invalid={error?true:undefined} aria-describedby={error?error+' '+note:note} maxLength={entryDraftLimit} type="text" autoCapitalize="off" spellCheck={false} value={value} onChange={e=>set(e.currentTarget.value)} placeholder={station?'Value':f.unit?'Value or value with unit':'Enter a value'}/>
    {!station&&<Tolerance field={f} id={note}/>}
  </div>
}
export function Fields({item:m,value,set,issues=[]}:{item:Item,value:Answer,set:(a:Answer)=>void,issues?:EntryIssue[]}){
  const issue=(i:number)=>issues.find(r=>r.index===i)?.message
  const group=useId()
  const list=Array.isArray(value)?value:[]
  function update(n:number,i:number,s:string){
    set(Array.from({length:n},(_,j)=>j===i?s:list[j]??''))
  }
  if(m.kind==='number')return <Quantity problem={issue(0)} field={m.field} value={String(value)} set={set}/>
  if(m.kind==='vector')return <div className="stack">{m.fields.map((f,i)=><Quantity key={i} problem={issue(i)} field={f} value={list[i]??''} set={s=>update(m.fields.length,i,s)}/>)}</div>
  if(m.kind==='sketch')return <fieldset className="stack-tight sample-entry">
    <legend>Enter a value at each mark to draw your sketch.</legend>
    <div className="sample-head" aria-hidden="true"><span>{m.xLabel}</span><span>{m.field.label} {m.field.unit?'('+m.field.unit+')':''}</span></div>
    {m.xs.map((x,i)=><Quantity key={i} problem={issue(i)} field={m.field} station={{x,note:group}}
      label={m.xLabel+' = '+x+' · '+m.field.label} value={list[i]??''} set={s=>update(m.xs.length,i,s)}/>)}
    <Tolerance field={m.field} id={group}/>
    <AnswerFigure item={m} value={value}/>
  </fieldset>
  if(m.kind==='design'){
    const current=list.length?list:m.controls.map(c=>String(c.initial))
    const values=simulate(m,current)
    return <div className="stack">
      {m.controls.map((c,i)=>{
        const active=selectedSetting(m,i,current[i]??'')
        const warning=lengthIssue(current[i])??issue(i)
        const change=(value:string)=>set(current.map((s,j)=>i===j?value:s))
        const id=group+'-design-'+i
        return <div className="stack-tight" key={i}>
          <div className="design-entry">
            <Slider label={c.label} value={active??c.initial} min={c.min} max={c.max} step={c.step} unit={c.unit} hideValue set={v=>change(String(v))}/>
            <input type="text" aria-label={c.label+' value'} aria-describedby={id} autoCapitalize="off" spellCheck={false} maxLength={entryDraftLimit}
              value={current[i]??''} onFocus={e=>e.target.select()} onChange={e=>change(e.currentTarget.value)}
              aria-invalid={active===undefined?true:undefined}/>
          </div>
          <div id={id} className="stack-tight">
            <small>{active!==undefined&&<strong>{readable(active,8)} {c.unit} · </strong>}Range {c.min}–{c.max} {c.unit} in steps of {c.step} {c.unit}</small>
            {m.grid==='whole-v1'&&c.unit!=='%'&&<small>For a repeating unit conversion, keep at least 12 significant digits.</small>}
            {active===undefined&&<small className="oxide" role={warning?'alert':undefined}>{warning??'Check the value and units.'} The slider shows its starting position. Your entry is saved. Edit it or move the slider.</small>}
          </div>
        </div>
      })}
      <div className="sheet stack-tight" role="region" aria-label="Simulated readings">
        <span className="mini">Simulated readings</span>
        <dl className="ledger" aria-live="polite" aria-atomic="true">{values.map((m,i)=><div key={i}><dt>{m.label}</dt><dd>{readable(m.value,6)} {m.unit}</dd></div>)}</dl>
        {!values.length&&<p>Check your setting against the allowed increments.</p>}
      </div>
      {!list.length&&<>
        {issue(0)&&<small className="oxide" role="alert" id={group}>{issue(0)}</small>}
        <button type="button" className="link" aria-describedby={issue(0)?group:undefined} onClick={()=>set(current)}>Use these starting values</button>
      </>}
    </div>
  }
  if(m.kind==='order'||m.kind==='match'){
    const labels='left' in m?m.left:m.choices.map((_,i)=>'Step '+(i+1))
    return <fieldset className="stack"><legend>{m.kind==='order'?'Put each step in its place.':'Use each answer once.'}</legend>
      {labels.map((s,i)=><div key={i} className="field"><label htmlFor={group+'-pick-'+i}>{s}</label>
        <select id={group+'-pick-'+i} aria-invalid={issue(i)?true:undefined} aria-describedby={issue(i)?group+i:undefined} value={list[i]??''} onChange={e=>update(labels.length,i,e.target.value)}>
          <option value="">Choose…</option>{m.choices.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        {issue(i)&&<small className="oxide" role="alert" id={group+i}>{issue(i)}</small>}
        {list[i]&&<small>{m.choices.find(c=>c.id===list[i])?.label}</small>}
      </div>)}
    </fieldset>
  }
  const single=m.kind==='single'
  return <fieldset>
    <legend className="caption step-note">{single?'Choose one.':m.kind==='fbd'?'Isolate the '+m.body+'. Include each external force once.':'Select all that apply.'}</legend>
    {issue(0)&&<small className="oxide" role="alert" id={group}>{issue(0)}</small>}
    <div className="choices">{m.choices.map((c,i)=><label key={c.id}>
      <input type={single?'radio':'checkbox'} aria-invalid={issue(i)?true:undefined} aria-describedby={issue(i)?group:undefined} name={group} value={c.id} checked={single?value===c.id:list.includes(c.id)} onChange={e=>set(single?c.id:e.target.checked?[...list,c.id]:list.filter(x=>x!==c.id))}/>
      <span>{m.kind==='fbd'&&<span className="force-index" aria-hidden="true">{i+1} </span>}{c.label}</span>
    </label>)}</div>
    {m.kind==='fbd'&&(list.length?<AnswerFigure item={m} value={value}/>:<small className="force-note">Select a force to draw its arrow.</small>)}
  </fieldset>
}
export function Solution({item:m}:{item:Item}){
  const title=workshopSources.get(m.source)
  const boundary=m.kind==='number'?m.field.boundary:undefined
  return <div className="stack-tight break-word">
    <p><strong>{m.kind==='design'?'One design that works':'Worked answer'}</strong></p>
    <p>{boundary&&boundary!=='exact-v1'?'Approximately ':''}{answerText(m,m.key)}</p>
    <p>{m.solution}</p>
    {boundary&&boundary!=='exact-v1'&&<p>For a setting in fixed steps, use the full calculation and round {boundary==='minimum-v1'?'up to meet the minimum':'down to stay within the maximum'}.</p>}
    <small>{title?<a href={m.source} target="_blank" rel="noreferrer">{title}<span className="sr"> (opens in a new tab)</span></a>:m.source}</small>
  </div>
}
export function ReviewItem({a,withStem=true}:{a:Attempt,withStem?:boolean}){
  const it=a.item
  return <div className="stack">
    {withStem&&<><p className="lead">{it.stem}</p><p className="caption">{it.assumptions}</p><EvidenceFigure figure={it.figure} after/></>}
    <p><strong>Your answer</strong> · {answerText(it,a.answer)}</p>
    <AnswerFigure item={it} value={a.answer}/>
    <p className="inkline">{statusText(a)} · {readable(a.grade.score,2)}/1{a.hints||a.try>1||a.reveal?' · supported':''}{a.confidence==='sure'&&!a.grade.correct?' · marked certain':''}</p>
    {!a.grade.correct&&<p>{a.grade.feedback}</p>}
    <Solution item={it}/>
    <div className="actions"><Link href={'/lesson/'+it.skill+'?step=explain'}>Governing idea</Link><Link href={'/lab/'+it.skill}>Try the lab</Link></div>
  </div>
}
