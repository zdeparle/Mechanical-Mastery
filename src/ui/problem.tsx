import {useId} from 'react'
import type {EntryIssue} from '../core/entryReview'
import {inspectFields} from '../bank/grade'
import {simulate,answerText,parseQuantity} from '../bank'
import type {Item,Answer,Field,Figure} from '../bank'
import type {Attempt} from '../core/study'
import {readable,Link} from '../core/route'
import {wrenchDrawing} from '../rigs/stand'
import {Plate,accent,ink,mint} from '../rigs/plate'
import {Canvas,Fold,Slider} from './base'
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
  return <figure className="stack-tight"><figcaption>{f.alt}</figcaption><div className="scroll" tabIndex={0} role="region" aria-label="Problem data"><table>
    <thead><tr>{headers.map((h,j)=><th key={j}>{h}</th>)}</tr></thead>
    <tbody>{lines.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody>
  </table></div></figure>
}
function Quantity({field:f,value,set,label,problem}:{field:Field,value:string,set:(s:string)=>void,label?:string,problem?:string}){
  const id=useId()
  return <label className="field">{label??f.label}{f.unit?' ('+f.unit+')':''}
    {problem&&<small className="oxide" id={id}>{problem}</small>}
    <input aria-invalid={problem?true:undefined} aria-describedby={problem?id:undefined} maxLength={100} type="text" autoCapitalize="off" spellCheck={false} value={value} onChange={e=>set(e.currentTarget.value)} placeholder={f.unit?'Value or value with unit':'Enter a value'}/>
    <small>Tolerance ±{f.abs} {f.unit}{f.rel?' or '+readable(f.rel*100,5)+'%, whichever is larger':''}</small>
  </label>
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
  if(m.kind==='sketch')return <fieldset className="stack">
    <legend>Sketch by sampling {m.field.label.toLowerCase()} at each position.</legend>
    {m.xs.map((x,i)=><Quantity key={i} problem={issue(i)} field={m.field} label={m.xLabel+' = '+x+' · '+m.field.label} value={list[i]??''} set={s=>update(m.xs.length,i,s)}/>)}
  </fieldset>
  if(m.kind==='design'){
    const current=list.length?list:m.controls.map(c=>String(c.initial))
    const invalid=inspectFields(m,current)
    const values=invalid.length?[]:simulate(m,current)
    return <div className="stack">
      {m.controls.map((c,i)=>{
        const n=parseQuantity(current[i]??'',c.unit)
        const active=!invalid.includes(i)&&'value' in n?n.value:undefined
        const change=(value:string)=>set(current.map((s,j)=>i===j?value:s))
        const id=group+'-design-'+i
        return <div className="stack-tight" key={i}>
          <div className="design-entry">
            <Slider label={c.label} value={active??c.initial} min={c.min} max={c.max} step={c.step} unit={c.unit} hideValue set={v=>change(String(v))}/>
            <input type="text" aria-label={c.label+' value'} aria-describedby={id} autoCapitalize="off" spellCheck={false} maxLength={100}
              value={current[i]??''} onFocus={e=>e.target.select()} onChange={e=>change(e.currentTarget.value)}
              aria-invalid={active===undefined?true:undefined}/>
          </div>
          <div id={id} className="stack-tight">
            <small>{active!==undefined&&<strong>{readable(active,8)} {c.unit} · </strong>}Range {c.min}–{c.max} {c.unit} in steps of {c.step} {c.unit}</small>
            {active===undefined&&<small className="oxide">{issue(i)??'Check the value and units.'} The slider shows its starting position. Your entry is saved. Edit it or move the slider.</small>}
          </div>
        </div>
      })}
      <div className="sheet stack-tight">
        <span className="mini">Simulated readings</span>
        <dl className="ledger">{values.map((m,i)=><div key={i}><dt>{m.label}</dt><dd>{readable(m.value,6)} {m.unit}</dd></div>)}</dl>
        {!values.length&&<p>Check your setting against the allowed increments.</p>}
      </div>
      {!list.length&&<button type="button" className="link" onClick={()=>set(current)}>Use these starting values</button>}
    </div>
  }
  if(m.kind==='order'||m.kind==='match'){
    const labels='left' in m?m.left:m.choices.map((_,i)=>'Step '+(i+1))
    return <fieldset className="stack"><legend>{m.kind==='order'?'Put each step in its place.':'Use each answer once.'}</legend>
      {labels.map((s,i)=><label key={i} className="field">{s}
        <select aria-invalid={issue(i)?true:undefined} aria-describedby={issue(i)?group+i:undefined} value={list[i]??''} onChange={e=>update(labels.length,i,e.target.value)}>
          <option value="">Choose…</option>{m.choices.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        {issue(i)&&<small className="oxide" id={group+i}>{issue(i)}</small>}
        {list[i]&&<small>{m.choices.find(c=>c.id===list[i])?.label}</small>}
      </label>)}
    </fieldset>
  }
  const single=m.kind==='single'
  return <fieldset>
    <legend className="caption step-note">{single?'Choose one.':m.kind==='fbd'?'Isolate the '+m.body+'. Include each external force once.':'Select all that apply.'}</legend>
    <div className="choices">{m.choices.map(c=><label key={c.id}>
      <input type={single?'radio':'checkbox'} name={group} value={c.id} checked={single?value===c.id:list.includes(c.id)} onChange={e=>set(single?c.id:e.target.checked?[...list,c.id]:list.filter(x=>x!==c.id))}/>
      <span>{c.label}</span>
    </label>)}</div>
    {m.kind==='fbd'&&<div className="sheet stack-tight"><strong>Forces on {m.body}</strong>
      <small role="status">{list.length} {list.length===1?'force selected':'forces selected'}</small>
      {list.length?m.choices.filter(c=>list.includes(c.id)).map(c=><span key={c.id}>{c.label}</span>):<small>No forces placed.</small>}
    </div>}
  </fieldset>
}
export function Solution({item:m}:{item:Item}){
  return <div className="stack-tight">
    <p><strong>{m.kind==='design'?'One design that works':'Worked answer'}</strong></p>
    <p>{answerText(m,m.key)}</p>
    <p>{m.solution}</p><small>{m.source}</small>
  </div>
}
export function ReviewItem({a,withStem=true}:{a:Attempt,withStem?:boolean}){
  const it=a.item
  return <div className="stack">
    {withStem&&<><p className="lead">{it.stem}</p><p className="caption">{it.assumptions}</p><EvidenceFigure figure={it.figure} after/></>}
    <p><strong>Your answer</strong> · {answerText(it,a.answer)}</p>
    <p className="inkline">{statusText(a)} · {readable(a.grade.score,2)}/1{a.hints||a.try>1||a.reveal?' · supported':''}{a.confidence==='sure'&&!a.grade.correct?' · marked certain':''}</p>
    {!a.grade.correct&&<p>{a.grade.feedback}</p>}
    <Solution item={it}/>
    <div className="actions"><Link href={'/lesson/'+it.skill+'?step=explain'}>Governing idea</Link><Link href={'/lab/'+it.skill}>Try the lab</Link></div>
  </div>
}
