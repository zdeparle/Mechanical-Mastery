import {lazy,memo,Suspense,useId,useRef,useState} from 'react'
import {Check,FlaskConical,RotateCcw,Save} from 'lucide-react'
import {Link,readable} from '../core/route'
import {useQuestionArchive} from './companionArchive'
import {original,restricted} from '../core/take'
import {useSaved,useVault,vault} from '../core/vault'
import {see,type SavedRun} from '../core/shelf'
import {savedRunPath} from '../core/surfaces'
import type {Rig,Values} from '../rigs'
import {Fold,Loader,Modal,Slider,saveRun} from '../ui/base'
import {useTransport} from '../ui/controls'
import {Inputs,Instrument,TableReadout,freshBench,useBench} from '../ui/rig'
import {acknowledge,readingRoute} from './companionState'
import type {Figure,Prompt} from './companionState'
import {compareReadings,depthReadings,replayPosition,usableScene,validInputs,variableSection} from './companionReadings'
import {questionFor,requestedRuns,type RequestedRun} from './companionQuestions'
import {evidenceFor,sceneReport} from './companionEvidence'
import './rail.css'

const Studio=lazy(()=>import('./Studio').then(m=>({default:m.Studio})))
type Capture=(values:Values,fraction:number)=>void
type ActionProps={r:Rig,figure:Figure,storage:string,capture:Capture,requested?:RequestedRun[],question?:number}
const labels={predict:'Make a prediction',calculate:'Work it out',design:'Choose a design'}
const meters=(x:number)=>readable(x,4)+' mm'

// A draft can change on every keystroke. Recompute the model when its
// inputs or the selected stop change, independently of the written note.
const Measurements=memo(function Measurements({r,figure,values,fraction,question}:{r:Rig,figure:Figure,values:Values,fraction:number,question?:number}){
  const [align,setAlign]=useState(false)
  const missing=<p>This run falls outside the current model. Reopen the lab to make a new comparison.</p>
  if(variableSection(r.id,figure.preset)){
    const reading=depthReadings(figure,values)
    if(!reading)return missing
    const {example:old,trial:run}=reading
    return <>
      <p>At {meters(old.h)} depth the reference bar sags {meters(old.model.sag)}. At your {meters(run.h)} depth it sags {meters(run.model.sag)}. The limit is 0.50 mm.</p>
      <Fold title="Can any allowed rectangle pass?">
        <p>At fixed area, increasing depth increases the second moment with the square of that depth. The stiffest allowed rectangle uses all 24 mm and still sags {meters(run.best.sag)}. A solid rectangle needs at least {meters(run.minH)} of depth to meet this limit.</p>
      </Fold>
    </>
  }
  try{
    const result=compareReadings(r,figure,values,fraction,align)
    if(!result)return missing
    const {trial,runs,rows,controls,mismatch}=result
    const observation=question?evidenceFor(r,question,result):{heading:'Your run',text:trial.result.feedback}
    const {warning}=sceneReport(r.id,trial.result,question)
    const headings=<thead><tr><th scope="col">Quantity</th>
      {runs.map((run,i)=><th key={i} scope="col">{run.label}</th>)}</tr></thead>
    return <>
      {(mismatch||fraction!==1)&&<p className="small" role="status">
        {mismatch&&!align?'The example and your run stop at different points. ':''}
        {align?'The example now uses your replay position. ':''}
        A percentage marks progress through a run. Changing the duration can change the elapsed time at the same percentage.
      </p>}
      {mismatch&&<div><button className="subtle" aria-pressed={align} onClick={()=>setAlign(!align)}>
        Match example to my replay position</button></div>}
      <div className="scroll" tabIndex={0} role="region" aria-label="Run comparison">
        <table><caption>Readings at the selected instants</caption>{headings}
          <tbody>
            {(mismatch||fraction!==1)&&<tr><th scope="row">Replay position</th>{runs.map((run,i)=><td key={i}>{replayPosition(run.t)}</td>)}</tr>}
            {rows.map(row=><tr key={row.key}><th scope="row">{row.label}</th>
              {row.cells.map((cell,i)=><td key={i}>{cell}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
      {warning&&<p className="inkline">{warning}</p>}
      <p><strong>{observation.heading}. </strong>{observation.text}</p>
      {!!controls.length&&<Fold title="Which settings differed?">
        <div className="scroll" tabIndex={0} role="region" aria-label="Settings comparison">
          <table><caption>Settings that changed</caption>{headings}
            <tbody>{controls.map(row=><tr key={row.key}><th scope="row">{row.label}</th>
              {row.cells.map((cell,i)=><td key={i}>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </Fold>}
    </>
  }catch{return missing}
})

function SectionLab({figure,storage,capture}:ActionProps){
  const ref=figure.preset.height
  const [value,set]=useSaved(storage,ref)
  const h=Number.isFinite(value)&&value>=6&&value<=24?value:ref
  const {model,b,passes}=restricted(h)
  return <div className="stack">
    <p>Keep 400 mm² of steel under a 24 mm bracket. The simply supported span is 1 m. The camera applies 100 N at the middle. Use E = 200 GPa.</p>
    <Slider edit label="Vertical depth" min={6} max={24} step={.1} unit="mm" value={h} set={set}/>
    <dl className="ledger">
      <div><dt>Width</dt><dd>{meters(b)}</dd></div>
      <div><dt>Sag at the center</dt><dd>{meters(model.sag)}</dd></div>
      <div><dt>0.50 mm limit</dt><dd>{passes?'Met':'Exceeded'}</dd></div>
    </dl>
    <p>At fixed area the second moment is 400h²/12 in mm⁴, with depth h in millimeters. How much sag can you remove before the bar touches the bracket?</p>
    <div className="actions"><button className="primary" onClick={()=>capture({...figure.preset,height:h,width:b},1)}>Compare with example</button>
      <button className="subtle" onClick={()=>set(ref)}><RotateCcw size={16}/> Restore example</button>
      <Link href={'/harder/06-03?from=scene&depth='+h}>Open the full bracket problem</Link></div>
  </div>
}
function CameraLab({r,figure,storage,capture}:ActionProps){
  const [v,set]=useSaved<Values>(storage,figure.preset)
  const tr=useTransport(v.position,12,x=>set(prev=>({...prev,position:x})),storage)
  const values={...v,position:tr.t}
  const update=(v:Values)=>{tr.pause();set(old=>({...old,...v}))}
  const restore=()=>{tr.pause();set(figure.preset)}
  const setup={...original,stage:2 as const,position:tr.t,edge:!!v.edge,flip:!!v.flip,mag:v.magnification}
  return <div className="stack">
    <Suspense fallback={<Loader/>}><Studio s={setup} playback={tr} compare={false}/></Suspense>
    <Slider label="Camera from A" min={0} max={1} unit="m" step={.01} value={tr.t} set={v=>tr.seek(v)} edit/>
    <div className="actions">
      <button className="secondary" aria-pressed={!!v.edge} onClick={()=>update({edge:+!v.edge})}>Rail on edge</button>
      <button className="secondary" aria-pressed={!!v.flip} onClick={()=>update({flip:+!v.flip})}>Reverse ends</button>
      <button className="secondary" aria-pressed={v.magnification>1} onClick={()=>update({magnification:v.magnification>1?1:10})}>Show sag ×10</button>
    </div>
    <p>Orientation changes represent separate unloaded setups. The magnification changes the display only.</p>
    <div className="actions"><button className="primary" onClick={()=>capture(values,1)}>Compare with example</button>
      <button className="subtle" onClick={restore}><RotateCcw size={16}/> Restore example</button></div>
    <p className="small">{r.assumptions}</p>
  </div>
}
function GeneralLab({r,figure,storage,capture,requested,question}:ActionProps){
  const b=useBench(r,storage)
  const compare=useRef<HTMLButtonElement>(null)
  const pair=figure.comparison
  const restore=(alternate=false)=>b.apply(alternate&&pair?pair.preset:figure.preset,figure.fraction??1,
    {view:figure.camera==='diagram'?'diagram':'machine',baseline:null})
  const [table,show]=useState(false)
  return <div className="stack">
    {(figure.fraction??1)<1&&<p className="small">The example pauses at {replayPosition(figure.fraction??1)} of this run. You can read that instant or continue to the end.</p>}
    {requested&&<div className="stack-tight">
      <p className="small">Test a condition from the question. Each button applies the named change to the example and advances to the end.</p>
      <div className="actions" role="group" aria-label="Conditions from the question">
        {requested.map(option=><button className="secondary" key={option.label}
          onClick={()=>b.apply({...figure.preset,...option.set},1,{baseline:null})}>{option.label}</button>)}
      </div>
    </div>}
    {pair&&<div className="actions" role="group" aria-label="Compared examples">
      <button className="secondary" onClick={()=>restore()}>Use {pair.first}</button>
      <button className="secondary" onClick={()=>restore(true)}>Use {pair.second}</button>
    </div>}
    <div className="bench-layout"><Instrument b={{...b,result:sceneReport(r.id,b.result,question)}}/>
      <div className="stack"><Inputs b={b} presets={false}/>{!pair&&<button className="subtle" onClick={()=>restore()}><RotateCcw size={16}/> Restore this example</button>}</div>
    </div>
    <div className="actions"><button ref={compare} className="primary" onClick={()=>capture(b.values,b.playback.t)}>Compare with example</button>
      {b.playback.t<1&&<button className="secondary" onClick={()=>{b.playback.seek(1);compare.current?.focus()}}>Read at end</button>}
      <button className="link" onClick={()=>show(!table)} aria-expanded={table}>{table?'Close data tables':'Inspect data tables'}</button></div>
    {table&&b.result.plots.map((plot,i)=><TableReadout playing={b.playback.playing} key={i} plot={plot}/>)}
    <Fold title="Model limits"><p>{r.assumptions}</p><p>{r.limit}</p></Fold>
  </div>
}

// Reuse a notebook link after reload only for this exact observation. A
// revised note, changed setting or different stop can have its own record.
function CapturedRun({r,index,route,values,time,note}:{r:Rig,index:number,route:string,values:Values,time:number,note:string}){
  const db=useVault()
  const [failed,report]=useState(false)
  const saved=db.list<SavedRun>('run:').find(({value:v})=>v&&v.skill===r.id&&v.route===route&&v.time===time&&
    v.success===undefined&&(v.note??'')===note&&/^[a-zA-Z0-9_-]{8,82}$/.test(v.id)&&
    Object.keys(v.values).length===Object.keys(values).length&&Object.keys(values).every(k=>values[k]===v.values[k]))?.value
  if(saved)return <Link href={savedRunPath(saved)}>Open saved run</Link>
  return <>
    <button className="subtle" onClick={()=>report(!saveRun(r.id,r.title+' · Scene '+(index+1),values,{time,route,note}))}>
      <Save size={17}/> Save run in notebook</button>
    {failed&&<p role="alert">The notebook could not save this run. Your comparison is still here.</p>}
  </>
}

type Props={r:Rig,version:string,index:number,figure:Figure,prompt?:Prompt,onBegin?:()=>void,written?:boolean,origin?:string}

/** Revisit a kept response from inside the explanation. A draft is still
 * editable on its own page and is never presented as a committed prediction. */
export function Recall({r,version,index,prompt,reopen}:{r:Rig,version:string,index:number,prompt:Prompt,reopen:()=>void}){
  const {response:answer}=useQuestionArchive(r.id,version,index)
  const given=questionFor(r.id,index+1)?.given
  const [ready,show]=useState(false)
  if(!answer.responded||!answer.values&&!answer.original)return null
  return <Fold title={(answer.values?'Your trial':'Your response')+' in section '+(index+1)} whenOpened={()=>show(true)}>
    {ready&&<div className="stack-tight">
      <p>{prompt.prompt}</p>
      {given&&<p className="small">{given}</p>}
      {answer.original&&<p>Your first response was “{answer.original}”</p>}
      {answer.answer&&answer.answer!==answer.original&&<p>Your current note is “{answer.answer}”</p>}
      {answer.values&&<>
        <p className="small">The explanation follows the published example. Here is what your settings produced.</p>
        <Measurements r={r} figure={prompt} values={answer.values} fraction={answer.fraction??1} question={index+1}/>
      </>}
      <button className="link" onClick={reopen}>Return to section {index+1}</button>
    </div>}
  </Fold>
}
/** An experiment has a separate key so exploring a chapter never overwrites the free lab. */
export function Workshop({r,version,index,figure,prompt,onBegin,written,origin}:Props){
  const question=written&&prompt?questionFor(r.id,index+1):undefined
  const requested=question?requestedRuns[r.id+'#'+(index+1)]:undefined
  const givens=useId()
  const [announcement,say]=useState('')
  const {key,response,record,previous,priorPrompt,earlierScene}=useQuestionArchive(r.id,version,index)
  const storage='scene:'+key
  const [lab,open]=useState(false)
  const [invalid,hold]=useState(false)
  const [inspectPrior,inspect]=useState(false)
  const answer=response.answer??''
  const section=variableSection(r.id,figure.preset),studio=r.id==='06-03'&&figure.camera==='studio'&&!section
  const start=(restart=false)=>{
    onBegin?.()
    say('')
    const entry=vault.entry(storage)
    if(!restart&&entry?.value!=null&&!usableScene(r,figure,entry.value)){
      hold(true)
      open(true)
      return
    }
    if(restart||entry?.value==null){
      const prior=!restart&&!entry?earlierScene?.value:undefined
      const captured=!restart&&!entry&&!earlierScene?response.values:undefined
      const values=r.normalize(validInputs(r,captured)?captured:figure.preset)
      const initial=section?(usableScene(r,figure,captured?.height)?captured!.height:figure.preset.height):studio?values:
        {...freshBench(r),values,t:captured&&validInputs(r,captured)?response.fraction??1:figure.fraction??1,view:figure.camera==='diagram'?'diagram':'machine'}
      vault.put(storage,usableScene(r,figure,prior)?prior:initial)
    }
    hold(false)
    see(r.id,'investigated')
    open(true)
  }
  const capture:Capture=(values,fraction)=>{
    record(old=>acknowledge(old,values,fraction))
    open(false)
    say('Your trial is ready below the experiment button.')
  }
  const action={r,figure,storage,capture,requested,question:question?index+1:undefined}
  const route=origin??(version.startsWith('read-')?readingRoute(r.id,index):'/watch/'+r.id+'?chapter='+(index+1))
  return <div className="stack watch-check">
    {prompt&&<>
      <h3>{labels[prompt.kind]}</h3>
      {question?.given&&<p className="small" id={givens}>{question.given}</p>}
      <label className="field"><span>{prompt.prompt}</span>
        <textarea aria-describedby={question?.given?givens:undefined} rows={2} maxLength={2200} placeholder="Write your reasoning…" value={answer} onChange={e=>record({...response,answer:e.target.value})}/>
      </label>
      <small>Saved as you type. Keeping a response or comparing a run preserves your first written answer. These notes carry no grade.</small>
      {response.original&&response.original!==answer&&<p className="inkline">Your first response was “{response.original}”</p>}
    </>}
    {previous&&(previous.original||previous.answer||previous.values)&&<Fold title={priorPrompt?'Earlier question and response':'Previous edition'} whenOpened={()=>inspect(true)}>
      {priorPrompt?<p>{priorPrompt}</p>:<p>This section used the same question and settings in the previous edition.</p>}
      {previous.original&&previous.original!==previous.answer&&<p>Your first response to that question was “{previous.original}”</p>}
      {previous.answer&&<p>Your earlier response was “{previous.answer}”</p>}
      {inspectPrior&&previous.values&&<Measurements r={r} figure={figure} values={previous.values} fraction={previous.fraction??1}/>}
    </Fold>}
    <div className="actions">
      {prompt&&<button className="secondary" disabled={!answer.trim()} onClick={()=>record(acknowledge(response))}>
        {response.original&&<Check size={17}/>}{response.original?'Keep revision':'Keep response'}</button>}
      <button className={prompt?'link':'secondary'} onClick={()=>start()}><FlaskConical size={18}/> {prompt?'Try in the lab':'Explore this setup'}</button>
    </div>
    <span className="sr" role="status">{announcement}</span>
    {response.values&&<div className="stack-tight">
      <p className="small">The explanation follows the original example. Your settings are kept separately.</p>
      <Measurements question={question?index+1:undefined} key={response.fraction??1} r={r} figure={figure} values={response.values} fraction={response.fraction??1}/>
      {!section&&!lab&&validInputs(r,response.values)&&<CapturedRun r={r} index={index} route={route} values={response.values} time={response.fraction??1} note={answer}/>}
    </div>}
    {lab&&<Modal title={r.title} wide close={()=>open(false)}>
      <div className="stack">
        <p>{prompt?.prompt??r.instruction}</p>
        {question?.given&&<p className="small">{question.given}</p>}
        {invalid?<div className="stack-tight">
          <p role="alert">This experiment has saved settings the current model cannot use. Restarting replaces only this setup. Your written response and notebook entries stay intact.</p>
          <button className="secondary" onClick={()=>start(true)}>Restart from the example</button>
        </div>:section?<SectionLab {...action}/>:studio?<CameraLab {...action}/>:<GeneralLab {...action}/>}
      </div>
    </Modal>}
  </div>
}
