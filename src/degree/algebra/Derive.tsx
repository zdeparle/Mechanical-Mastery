import {lazy,Suspense,useMemo,useRef,useState} from 'react'
import {useSaved,useVault} from '../../core/vault'
import {Diagram,type Drawing} from '../figures/Ink'
import {Equation} from '../Equation'
import {useStudyHelp} from '../useStudyHelp'
import {Fold,Tag} from '../../ui/base'
import {findCourse} from '../catalog'
import {formerDerivations} from '../derivations'
import {studyNumber} from '../mark'
import {PrintBlank} from '../Worksheet'
import {compareFormula,previewFormula,type Application,type Verdict} from './check'
import {checkIn,formulaKey,type FormulaRow,type Response} from './record'
import {formulaLength} from './validation'
import {Given,quantity} from './Display'
import {pretty} from './dimension'
import './derive.css'

function Statement({q,id,figure,print=false}:{q:Application,id?:string,figure?:Drawing,print?:boolean}){
  return <>
    <p id={id}>{q.prompt}</p>
    {q.givenMath&&<div className="model-math">{q.givenMath.map(eq=><Equation key={eq} value={eq}/>)}</div>}
    <Diagram item={figure} print={print} folio="Model"/>
    <Given problem={q}/>
  </>
}
function PrintPrompt({q,figure}:{q:Application,figure?:Drawing}){
  return <PrintBlank label="Print this problem">
    <article className="study-print model-print">
      <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Week {q.week}</span></div>
      <p className="study-print-course">{findCourse(q.course)?.title} · Derive a formula</p>
      <h1>{q.title}</h1>
      <Statement q={q} figure={figure} print/>
      <h2>{quantity(q)}</h2>
      <p>Derive the expression, check its units and test a limiting case.</p>
      <div className="study-print-lines" aria-hidden="true">{Array.from({length:8},(_,i)=><i key={i}/>)}</div>
      <p className="study-print-return">Check your formula · /courses/{q.course}/{q.week}#derive</p>
    </article>
  </PrintBlank>
}
function Derivation({q,showCheck}:{q:Application,showCheck:boolean}){
  return <div className="stack model-solution">
    <h3>Derivation</h3>
    <ol className="stack-tight">{q.derivation.map((s,i)=>
      <li key={s}>{s}{q.stepMath?.[i]&&<Equation value={q.stepMath[i]}/>}</li>)}</ol>
    <div className="math-answer">
      <strong>{quantity(q)}</strong><Equation value={previewFormula(q,q.expected)}/>
    </div>
    {showCheck&&<p>{q.check}</p>}
  </div>
}

function Former({row}:{row:FormulaRow}){
  const db=useVault()
  const Old=useMemo(()=>lazy(async()=>{
    const prior=await row.read()
    return {default:()=> <div className="stack">
      <h3>{prior.title}</h3><Statement q={prior}/>
      <p>{quantity(prior)}</p>
    </div>}
  }),[row])
  const first=db.get<Response>(formulaKey(row,'first'))
  const last=db.get<Response>(formulaKey(row,'last'))
  const draft=db.get<string>(formulaKey(row,'input'))
  const notes=db.get<string>(formulaKey(row,'notes'))
  if(!first&&!last&&!draft&&!notes)return null
  return <Fold title="An earlier version of this problem">
    <Suspense fallback={<small>Loading the earlier question…</small>}><Old/></Suspense>
    {first&&<p>First entry · <code>{first.entry}</code></p>}
    {last&&last.entry!==first?.entry&&<p>Last check · <code>{last.entry}</code></p>}
    {draft&&draft!==last?.entry&&<p>Draft · <code>{draft}</code></p>}
    {notes&&<p className="model-notes">{notes}</p>}
  </Fold>
}

function Feedback({result,q}:{result:Verdict,q:Application}){
  const sample=result.example?.sample
  const unit=q.unit==='1'?'':' '+pretty(q.unit)
  return <div className="inkline stack-tight model-feedback">
    <strong>{result.state==='correct'?'Equivalent formula':result.reason==='dimension'?'Check dimensions':'Try another derivation'}</strong>
    <p>{result.note}</p>
    {sample&&result.example&&<details className="fold">
      <summary>Compare one set of inputs</summary>
      <p>Substitute these values in the units listed above. Keep the full precision of any values you computed.</p>
      <ul className="model-sample">{q.variables.map(v=><li key={v.name}>
        <var>{v.name}</var> = {studyNumber(sample.values[v.name],8)}{v.unit!=='1'?' '+pretty(v.unit):''}
      </li>)}</ul>
      <p>Your formula gives {studyNumber(result.example.obtained,7)}{unit}. The model gives {studyNumber(sample.result,7)}{unit}. Values shown here are rounded.</p>
    </details>}
  </div>
}
const keys=[['(','Open parenthesis'],[')','Close parenthesis'],['+','Add'],['−','Subtract'],['×','Multiply'],['/','Divide'],['^','Raise to a power'],['²','Square']]
export default function Derive({problem:q,figure}:{problem:Application,figure?:Drawing}){
  const db=useVault()
  const [draft,save]=useSaved(formulaKey(q,'input'),'')
  const [notes,write]=useSaved(formulaKey(q,'notes'),'')
  const [warning,warn]=useState('')
  const input=useRef<HTMLInputElement>(null)
  const first=db.get<Response>(formulaKey(q,'first'))
  const last=db.get<Response>(formulaKey(q,'last'))??first
  const revealed=db.get<boolean>(formulaKey(q,'solution'))
  const helped=db.get<boolean>(formulaKey(q,'hint'))
  const [showSteps,show]=useState(false)
  const hint=useStudyHelp(!!helped,()=>review('hint'))
  const feedback=useMemo(()=>last?.entry===draft?compareFormula(q,draft):null,[q,draft,last])
  const preview=useMemo(()=>feedback?.tex??previewFormula(q,draft),[feedback,q,draft])
  const older=formerDerivations.filter(r=>r.course===q.course&&r.week===q.week)
  function edit(next:string){warn('');save(next)}
  function insert(value:string){
    const field=input.current
    if(!field)return
    const a=field.selectionStart??draft.length,b=field.selectionEnd??a
    const next=draft.slice(0,a)+value+draft.slice(b)
    if(next.length>formulaLength){warn('Shorten your expression to add another symbol.');return}
    edit(next)
    field.focus({preventScroll:true})
    requestAnimationFrame(()=>field.setSelectionRange(a+value.length,a+value.length))
  }
  function check(){
    const result=compareFormula(q,draft)
    if(result.state==='invalid'){warn(result.note);input.current?.focus();return}
    if(!checkIn(db,q,draft,result.state==='correct')){warn('This check could not be saved. Keep your draft and review storage in Settings.');return}
    warn('')
  }
  function review(next:'hint'|'solution'){
    const key=formulaKey(q,next)
    if(!db.get(key)&&!db.put(key,true)){warn('Unable to save this step. Review storage in Settings.');return}
    if(next==='solution')show(!showSteps)
  }
  return <>
    <div className="between">
      <Tag>Derive a formula</Tag><PrintPrompt q={q} figure={figure}/>
    </div>
    <h2 id="derive-title">{q.title}</h2>
    <Statement q={q} figure={figure} id="derive-question"/>
    {older.map(row=><Former key={row.edition} row={row}/>)}
    <Fold title={notes?'Working notes · Saved':'Write out the steps'}>
      <label className="field">Derivation notes
        <textarea maxLength={2400} value={notes} rows={5} onChange={e=>write(e.target.value)}/>
      </label>
      <small>These notes are private. Only the expression below is checked.</small>
    </Fold>
    <form className="stack formula-work" onSubmit={e=>{e.preventDefault();check()}}>
      <div className="stack-tight">
        <label htmlFor="formula-input">{quantity(q)}</label>
        <input id="formula-input" ref={input} type="text" value={draft} maxLength={formulaLength} spellCheck={false}
          autoCapitalize="off" autoCorrect="off" autoComplete="off" onChange={e=>edit(e.target.value)}
          aria-describedby={'formula-instructions'+(warning?' formula-warning':'')} aria-invalid={warning?true:undefined}/>
        <div className="formula-pad" role="group" aria-label="Insert a symbol">
          {q.variables.map(v=><button type="button" className="symbol-key" key={v.name} aria-label={'Insert '+v.name}
            onClick={()=>insert(v.name)}><var>{v.name}</var></button>)}
          {keys.map(([v,label])=><button type="button" key={v} aria-label={label+' '+v} onClick={()=>insert(v)}>{v}</button>)}
        </div>
        <small id="formula-instructions">Enter just the expression. Use the letters above and keep their case. Type * for multiplication and ^ for powers. Group a denominator with parentheses.</small>
      </div>
      <div className="formula-preview stack-tight">
        <span className="mini">Your expression</span>
        {preview?<Equation value={preview}/>:<small>{draft?'Check the notation or units to see the typeset expression.':'Your formula will appear here as you type.'}</small>}
      </div>
      {warning&&<p id="formula-warning" role="alert" className="oxide">{warning}</p>}
      <div className="actions">
        <button type="submit" className="primary">{first?'Recheck formula':'Check formula'}</button>
        {!showSteps&&(helped||!revealed&&feedback?.state!=='correct')&&<button className="link" {...hint.trigger}>
          {hint.open?'Hide formula hint':'Formula hint'}
        </button>}
        <button type="button" className="link" aria-expanded={showSteps} onClick={()=>review('solution')}>{showSteps?'Hide derivation':'Show derivation'}</button>
      </div>
      <small>{first?('First check · '+(first.correct?'Correct':'Incorrect')+(first.guided?' with help':' without help')):
        helped||revealed?'Your first check will count as guided because you opened help.':'If you open a hint or the derivation now, your first check will count as guided.'}</small>
    </form>
    {hint.open&&!showSteps&&<p className="inkline" id={hint.id} aria-live="polite">{q.hint}</p>}
    <div role="status">{feedback&&feedback.state!=='invalid'&&<Feedback q={q} result={feedback}/>}</div>
    {first&&draft!==first.entry&&<Fold title="Compare your first formula">
      <div className="stack">
        <code>{first.entry}</code>
        <Feedback q={q} result={compareFormula(q,first.entry)} />
      </div>
    </Fold>}
    {showSteps&&<Derivation q={q} showCheck={feedback?.state!=='correct'}/>}
  </>
}
