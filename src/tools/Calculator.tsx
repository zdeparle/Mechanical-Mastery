import {useId,useEffect} from 'react'
import {ArrowRight} from 'lucide-react'
import {useSaved,useMedia,useVault} from '../core/vault'
import {Link,useRoute,go} from '../core/route'
import {magnitude} from '../core/measurement'
import {convertQuantity,unitChoices} from '../bank/units'
import {titleFor} from '../course/catalog'
import {Back,Fold,Journal,Mark,Tag} from '../ui/base'
import {Equation} from '../ui/math'
import type {ToolDraft} from './schema'
import {copyRail,railReading,applyReading,railPath,railWorkspace,turnSection,rotationNote,type CopiedRail} from './rail'
import {toolPath,converterPath} from './catalog'
import {starting,evaluate,readout,matchesExample,writtenUnit} from './engine'
import type {Tool,Case,Input} from './types'

type Update=(d:ToolDraft)=>void
function changeUnits(d:ToolDraft,key:string,unit:string):ToolDraft{
  return {...d,display:{...d.display,[key]:unit}}
}
function Units({list,unit,label,change}:{list:string[],unit:string,label:string,change:(value:string)=>void}){
  return list.length>1?<select aria-label={label+' unit'} value={unit} onChange={e=>change(e.target.value)}>
    {list.map(s=><option value={s} key={s}>{s||'Ratio'}</option>)}
  </select>:<span className="mono">{unit}</span>
}
function Field({field:f,d,update,state}:{field:Input,d:ToolDraft,update:Update,state:ReturnType<typeof evaluate>}){
  const id=useId()
  const {text,error,unit}=state.fields[f.key]
  function write(text:string,unit:string){
    const next=changeUnits(d,'i.'+f.key,unit)
    update({...next,values:{...d.values,[f.key]:{text,unit}}})
  }
  return <div className="tool-field">
    <label htmlFor={id}>{f.label}</label>
    <div className="tool-entry" onFocus={e=>{
      // A touch near the top edge can bring the live result into view over
      // the tapped number. Keep both the label and control below it.
      const line=e.currentTarget.closest('.tools-paper')?.querySelector<HTMLElement>('.tool-live')
      if(!line||!line.offsetHeight||getComputedStyle(line).position!=='sticky')return
      const top=e.currentTarget.parentElement?.getBoundingClientRect().top
      if(top!==undefined&&top<line.getBoundingClientRect().bottom+6){
        e.currentTarget.scrollIntoView({block:'center',behavior:'instant'})
      }
    }}>
      <input id={id} type="text" maxLength={100} spellCheck={false} autoComplete="off"
        aria-invalid={!!error} aria-describedby={error||f.hint?id+'-hint':undefined}
        value={text} onChange={e=>write(e.target.value,writtenUnit(f,e.target.value,unit))}/>
      <Units list={unitChoices(f.unit)} unit={unit} label={f.label} change={s=>{
        if(error)write(text,s)
        else update(changeUnits(d,'i.'+f.key,s))
      }}/>
    </div>
    {(error||f.hint)&&<small className={error?'oxide':''} id={id+'-hint'}>{error??f.hint}</small>}
  </div>
}

function Results({d,update,state}:{d:ToolDraft,update:Update,state:ReturnType<typeof evaluate>}){
  const {bad,error,result,prior,values}=state
  const issue=error||(bad.length?'Check '+bad.map(f=>f.label).join(', ')+'.':'')
  const output=result?.readings[0]
  const first=output&&readout(output,d,prior)
  return <section className="stack tool-results" aria-label="Calculation results">
    <div className="between">
      <h2 id="results" className="subhead" tabIndex={-1}>Results</h2>
      {result&&!prior&&<button className="link" onClick={()=>update({...d,baseline:values})}>Keep for comparison</button>}
      {d.baseline&&<button className="link" onClick={()=>update({...d,baseline:null})}>Clear comparison</button>}
    </div>
    <div role="status" aria-atomic="true" className={issue?'tool-error':'sr'}>
      {issue||output&&first&&[output.label,first.now,first.unit,first.change?'Change from saved reading. '+first.change:''].join(' ')}
    </div>
    {d.baseline&&!prior&&<p className="tool-error">The saved settings no longer give a valid result. Clear the comparison to save a new one.</p>}
    {result&&<>
      <dl className="tool-readings">
        {result.readings.map(r=>{
          const view=readout(r,d,prior)
          return <div key={r.key} data-result={r.key}>
            <dt>{r.label}</dt>
            <dd className="tool-value">
              <span className="mono">{view.now}</span>
              {r.value!==null&&<Units list={view.options} unit={view.unit} label={r.label+' result'} change={s=>update(changeUnits(d,'o.'+r.key,s))}/>}
            </dd>
            {view.before!==undefined&&<dd className="small tool-before">
              <span>Saved · {view.before}{view.before!=='Unavailable'&&view.unit?' '+view.unit:''}</span>
              {view.change&&<span>{view.change==='No change'?view.change:'Change · '+view.change}</span>}
            </dd>}
            {r.note&&<dd className="small">{r.note}</dd>}
            {view.warning&&<dd className="small oxide">{view.warning}</dd>}
          </div>
        })}
      </dl>
      {result.caution&&<p className="tool-error">{result.caution}</p>}
      <p className="tool-note">{result.interpretation}</p>
    </>}
  </section>
}

function LiveReading({d,state}:{d:ToolDraft,state:ReturnType<typeof evaluate>}){
  const output=state.result?.readings[0]
  const first=output&&readout(output,d)
  const caption=output&&first?output.label:state.bad[0]?.label??'Check the setup'
  const reading=first?first.now+(output?.value!==null&&first.unit?' '+first.unit:''):'Review inputs'
  return <a className="tool-live" href="#results">
    <span>{caption}</span><b className="mono">{reading}</b><ArrowRight size={17} aria-hidden="true"/>
  </a>
}

function CameraCheck({c,state,draft,set}:{c:Case,state:ReturnType<typeof evaluate>,draft:ToolDraft,set:Update}){
  const db=useVault()
  const {query}=useRoute()
  const current=state.result?copyRail(state.values,state.prior?draft.baseline:null):undefined
  const run=db.get<CopiedRail>(railWorkspace)
  const frame=run&&railReading(run)
  const comingBack=query.get('from')==='rail'
  if(!current&&!comingBack&&draft.example===null)return null
  if(!current&&!comingBack&&c.examples[draft.example??-1]?.label!=='Camera rail')return null
  return <section id="rail" tabIndex={-1} className="stack head-rule">
    <h2 className="subhead">Where is the camera?</h2>
    {comingBack&&(!frame?<p>This desk has no saved frame. Choose the Camera rail example to start a comparison.</p>:
      <div className="stack-tight">
        <p>The camera paused {magnitude(frame.position)} m from the pin on a {frame.width} × {frame.depth} mm rail. The last dimension is vertical.</p>
        <small>Load the camera example with this position and orientation. This replaces the current inputs and keeps your saved comparison.</small>
        <button type="button" className="secondary" onClick={()=>{
          set(applyReading(c,draft,run))
          go('/tools/beam?case=simple-point#results',true)
        }}>Use this frame</button>
      </div>)}
    {current?<div className="stack-tight">
      <p>{current.values.position===.5?'At midspan, the largest movement occurs directly under the camera.':
        current.values.position===0||current.values.position===1?'The camera is directly over a support. The ideal rail has no bending.':
        'The camera records movement under the load. Check that reading against the largest movement anywhere along the rail.'}
        {' '}The shot requires the camera at midspan with at most 0.50 mm of sag.</p>
      <small>{current.baseline?'The lab will compare both runs at the same fraction of travel.':draft.baseline?'Only the current setup matches the camera rail. The saved comparison stays here.':'The lab keeps free play and your original shot separate.'}
        {run?' Copying replaces the previous beam setup in the lab.':''}</small>
      <button type="button" className="secondary" onClick={()=>{
        if(db.put(railWorkspace,current))go(railPath)
      }}>Copy to the rail lab <ArrowRight size={17}/></button>
    </div>:<p>To use the rail lab, set a 1 m span, 100 N downward force, 200 GPa modulus and a 40 × 10 mm or 10 × 40 mm section.</p>}
  </section>
}

function Workspace({tool,c}:{tool:Tool,c:Case}){
  const lesson=c.lesson??tool.lesson
  const fieldId='tool:'+tool.id+':'+c.id
  const [draft,set]=useSaved<ToolDraft>(fieldId,starting(c))
  const state=evaluate(c,draft)
  const compact=useMedia('(max-width:800px)')
  const example=draft.example===null?undefined:c.examples[draft.example]
  const baseline=draft.baseline
  const modified=!matchesExample(c,draft,state)
  const isBeam=tool.id==='beam'
  const note=isBeam&&baseline&&state.prior&&state.result&&rotationNote(c,state.values,baseline,
    state.result.readings.some(r=>r.key==='moment'&&!!r.value))
  const load=(index:number|null)=>set({...starting(c,index),display:draft.display,baseline})
  const restore=()=>{
    if(!baseline||!state.prior)return
    set({...draft,values:Object.fromEntries(c.inputs.map(f=>[f.key,{text:String(baseline[f.key]),unit:f.unit}])),example:null})
  }
  return <>
    <LiveReading d={draft} state={state}/>
    <div className="tool-prompt">
      {compact?<Fold title="Assumptions and signs"><p>{c.setup}</p></Fold>:
        <div className="stack-tight"><Tag>{tool.cases.length>1?'Assumptions':c.label}</Tag><p>{c.setup}</p></div>}
      <div className="stack-tight">
        <label className="field">Try an example
          <select value={example?String(draft.example):''} onChange={e=>load(e.target.value===''?null:Number(e.target.value))}>
            <option value="">Starting values</option>
            {c.examples.map((x,i)=><option value={i} key={i}>{x.label}</option>)}
          </select>
        </label>
        {example&&<p>{example.question}</p>}
        {modified&&example&&<div className="between tool-modified">
          <small>Inputs differ from the example.</small>
          <button className="link" onClick={()=>load(draft.example)}>Restore example</button>
        </div>}
      </div>
    </div>
    <div className="tools-work">
      <section className="stack" aria-label="Calculation inputs">
        <div className="between"><h2 className="subhead" id="inputs" tabIndex={-1}>Inputs</h2>
          <button className="link" onClick={()=>load(null)}>Reset inputs</button></div>
        <small>Typed units override the menu. Each setup keeps its own inputs.</small>
        <div>{c.inputs.map(f=><Field key={f.key} field={f} d={draft} update={set} state={state}/>)}</div>
        {isBeam&&<div className="stack-tight">
          <button type="button" className="secondary" disabled={!state.result}
            onClick={()=>set(turnSection(draft,state.values))}>Swap width and depth</button>
          <small>{baseline?'Your saved comparison stays fixed.':'This keeps the original settings for comparison.'} Turn the section before applying the load.</small>
          {note&&<p className="tool-note">{note}</p>}
        </div>}
        {baseline&&state.prior&&<Fold title="Saved inputs">
          <dl className="stack-tight">
            {c.inputs.map(f=>{
              const unit=state.fields[f.key].unit
              let shown:string
              try{shown=magnitude(convertQuantity(baseline[f.key],f.unit,unit))+' '+unit}
              catch{shown=magnitude(baseline[f.key])+' '+f.unit}
              return <div className="between" key={f.key}><dt>{f.label}</dt><dd className="mono">{shown}</dd></div>
            })}
          </dl>
          <button className="link" onClick={restore}>Restore saved inputs</button>
        </Fold>}
        <a className="link tool-jump" href="#results">See all results</a>
      </section>
      <Results state={state} d={draft} update={set}/>
    </div>
    {isBeam&&c.id==='simple-point'&&<CameraCheck c={c} draft={draft} state={state} set={set}/>}
    <section className="tools-work head-rule" aria-label="How to check this calculation">
      <div className="stack">
        <h2 className="subhead">Work it through</h2><Equation value={c.equation}/>
        <ol>{c.reasoning.map((s,i)=><li key={i}>{s}</li>)}</ol>
      </div>
      <div className="stack">
        <h2 className="subhead">Where the model stops</h2><p>{c.limits}</p>
        <div className="actions"><Link href={'/lesson/'+lesson+'/text'}>Read the lesson</Link>
          <Link href={'/reference/'+lesson}>Lesson calculator</Link>
          <Link href={converterPath(c.inputs[0].unit)}>Convert units</Link>
        </div>
        <Fold title="Sources">{tool.sources.map((s,i)=><p key={i}><a href={s.url} rel="noreferrer">{s.label}</a></p>)}</Fold>
      </div>
    </section>
    <Link className="subtle" href={'/lab/'+lesson}>Experiment · {titleFor(lesson)} <ArrowRight size={18}/></Link>
  </>
}

export function Calculator({tool}:{tool:Tool}){
  const {query,hash}=useRoute()
  const compact=useMedia('(max-width:800px)')
  const chosen=query.get('case')
  const current=tool.cases.find(x=>x.id===chosen)??tool.cases[0]
  const mark='tool-'+tool.id+'-'+current.id
  const title=tool.title+' · '+current.label
  useEffect(()=>{document.title=title+' · Mechanical Mastery'},[title,hash])
  const setups=<nav aria-label="Calculation setup" className="tool-cases">
    {tool.cases.map(c=><Link key={c.id} href={toolPath(tool.id,c.id)} aria-current={c===current?'page':undefined}>{c.label}</Link>)}
  </nav>
  return <div className="page flow tools-paper">
    <div className="between"><Back href="/tools">Engineering tools</Back>
      <div className="row"><Mark id={mark} title={title}/><Journal id={mark} title={title}/></div>
    </div>
    <div className="stack"><Tag>Handbook / {(current.lesson??tool.lesson).replace('-','.')}</Tag>
      <h1>{tool.title}</h1><p className="lead">{tool.prompt}</p>
    </div>
    {tool.cases.length>1&&(compact?
      <Fold key={'choose-'+current.id} title={<span><small>Setup · </small>{current.label}</span>}>{setups}</Fold>:setups)}
    {chosen&&chosen!==current.id&&<p role="status">That setup is unavailable. Showing {current.label}.</p>}
    <Workspace key={current.id} tool={tool} c={current}/>
  </div>
}
