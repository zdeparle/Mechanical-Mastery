import {lazy,Suspense,useState} from 'react'
import {Check,FlaskConical,RotateCcw,Save} from 'lucide-react'
import {Link,readable} from '../core/route'
import {earlierReading} from '../course/readingHistory'
import {validPayload} from '../core/payload'
import {original,restricted} from '../core/take'
import {useSaved,vault} from '../core/vault'
import {see} from '../core/shelf'
import type {Rig,Values} from '../rigs'
import {Fold,Loader,Modal,Slider,saveRun} from '../ui/base'
import {useTransport} from '../ui/controls'
import {Inputs,Instrument,TableReadout,freshBench,useBench} from '../ui/rig'
import {acknowledge,none,responseKey} from './companionState'
import type {Figure,Prompt,ResponseRecord} from './companionState'
import './rail.css'

const Studio=lazy(()=>import('./Studio').then(m=>({default:m.Studio})))
type Capture=(values:Values,fraction:number)=>void
type ActionProps={r:Rig,figure:Figure,storage:string,capture:Capture,reset:()=>void}
const labels={predict:'Make a prediction',calculate:'Work it out',design:'Choose a design'}
const variableSection=(id:string,v:Values)=>id==='06-03'&&Number.isFinite(v.height)
const meters=(x:number)=>readable(x,4)+' mm'

function Measurements({r,figure,values,fraction}:{r:Rig,figure:Figure,values:Values,fraction:number}){
  if(variableSection(r.id,figure.preset)){
    const old=restricted(figure.preset.height),run=restricted(values.height)
    return <>
      <p>At {meters(old.h)} depth the reference bar sags {meters(old.model.sag)}. At your {meters(run.h)} depth it sags {meters(run.model.sag)}. The limit is 0.50 mm.</p>
      <Fold title="Can any allowed rectangle pass?">
        <p>At fixed area, increasing depth increases the second moment with the square of that depth. The stiffest allowed rectangle uses all 24 mm and still sags {meters(run.best.sag)}. A solid rectangle needs at least {meters(run.minH)} of depth to meet this limit.</p>
      </Fold>
    </>
  }
  try{
    const source=r.solve(figure.preset,figure.fraction??1),test=r.solve(values,fraction)
    const comparison=figure.comparison
    const alternate=comparison&&r.solve(comparison.preset,figure.fraction??1)
    return <div className="scroll"><table><caption>Readings at the selected instants</caption>
      <thead><tr><th scope="col">Quantity</th><th scope="col">{comparison?.first??'Example'}</th>
        {comparison&&<th scope="col">{comparison.second}</th>}<th scope="col">Your run</th></tr></thead>
      <tbody>{source.metrics.map(m=>{
        const value=test.metrics.find(t=>t.key===m.key)?.value
        const second=alternate?.metrics.find(t=>t.key===m.key)?.value
        return <tr key={m.key}><th scope="row">{m.label} {m.unit}</th><td>{readable(m.value,m.digits)}</td>
          {alternate&&<td>{second===undefined?'—':readable(second,m.digits)}</td>}
          <td>{value===undefined?'—':readable(value,m.digits)}</td></tr>
      })}</tbody>
    </table></div>
  }catch{return <p>Reopen the lab to compare the current model.</p>}
}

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
function CameraLab({r,figure,storage,capture,reset}:ActionProps){
  const [v,set]=useSaved<Values>(storage,figure.preset)
  const tr=useTransport(v.position,12,x=>set(prev=>({...prev,position:x})),storage)
  const values={...v,position:tr.t}
  const update=(v:Values)=>{tr.pause();set(old=>({...old,...v}))}
  const restore=()=>{tr.pause();reset();set(figure.preset)}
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
function GeneralLab({r,figure,storage,capture}:ActionProps){
  const b=useBench(r,storage)
  const pair=figure.comparison
  const restore=(alternate=false)=>b.apply(alternate&&pair?pair.preset:figure.preset,figure.fraction??1,
    {view:figure.camera==='diagram'?'diagram':'machine',baseline:null})
  const [table,show]=useState(false)
  return <div className="stack">
    {pair&&<div className="actions" role="group" aria-label="Compared examples">
      <button className="secondary" onClick={()=>restore()}>Use {pair.first}</button>
      <button className="secondary" onClick={()=>restore(true)}>Use {pair.second}</button>
    </div>}
    <div className="bench-layout"><Instrument b={b}/>
      <div className="stack"><Inputs b={b} presets={false}/>{!pair&&<button className="subtle" onClick={()=>restore()}><RotateCcw size={16}/> Restore this example</button>}</div>
    </div>
    <div className="actions"><button className="primary" onClick={()=>capture(b.values,b.playback.t)}>Compare with example</button>
      <button className="link" onClick={()=>show(!table)} aria-expanded={table}>{table?'Close data tables':'Inspect data tables'}</button></div>
    {table&&b.result.plots.map((plot,i)=><TableReadout playing={b.playback.playing} key={i} plot={plot}/>)}
    <Fold title="Model limits"><p>{r.assumptions}</p><p>{r.limit}</p></Fold>
  </div>
}

type Props={r:Rig,version:string,index:number,figure:Figure,prompt?:Prompt,onBegin?:()=>void}
/** An experiment has a separate key so exploring a chapter never overwrites the free lab. */
export function Workshop({r,version,index,figure,prompt,onBegin}:Props){
  const key=responseKey(r.id,version,index)
  const storage='scene:'+key
  const earlier=earlierReading(r.id,version)
  const priorKey=earlier&&responseKey(r.id,earlier.previous,index)
  const previous=priorKey?vault.get<ResponseRecord>(priorKey):undefined
  const priorPrompt=earlier?.prompts?.[index+1]
  const [response,record]=useSaved<ResponseRecord>(key,previous&&!priorPrompt&&!vault.entry(key)?previous:none)
  const [lab,open]=useState(false)
  const [saved,notify]=useState('')
  const answer=response.answer??''
  const section=variableSection(r.id,figure.preset),studio=r.id==='06-03'&&figure.camera==='studio'&&!section
  const start=()=>{
    onBegin?.()
    if(!section&&!studio&&!vault.get(storage)){
      const earlierBench=priorKey&&!vault.entry(storage)?vault.get('scene:'+priorKey):undefined
      const initial={...freshBench(r),values:r.normalize(figure.preset),t:figure.fraction??1,view:figure.camera==='diagram'?'diagram':'machine'}
      vault.put(storage,earlierBench&&validPayload('lab:'+r.id,earlierBench)?earlierBench:initial)
    }
    see(r.id,'investigated')
    open(true)
  }
  const capture:Capture=(values,fraction)=>{
    record(old=>acknowledge(old,values,fraction))
    notify('');open(false)
  }
  const save=()=>{
    if(!response.values)return
    const id=saveRun(r.id,r.title+' · Scene '+(index+1),response.values,{time:response.fraction??1,route:'/watch/'+r.id+'?chapter='+(index+1),note:answer})
    notify(id)
  }
  const action={r,figure,storage,capture,reset:()=>notify('')}
  return <div className="stack watch-check">
    {prompt&&<>
      <h3>{labels[prompt.kind]}</h3>
      <label className="field"><span>{prompt.prompt}</span>
        <textarea rows={2} maxLength={2200} placeholder="Write your reasoning…" value={answer} onChange={e=>record({...response,answer:e.target.value})}/>
      </label>
      <small>Saved as you type. These notes are for reflection and carry no grade.</small>
      {response.original&&response.original!==answer&&<p className="inkline">Your first response was “{response.original}”</p>}
    </>}
    {previous&&(previous.answer||previous.values)&&<Fold title={priorPrompt?'Earlier question and response':'Previous edition'}>
      {priorPrompt?<p>{priorPrompt}</p>:<p>This section used the same question and settings in the previous edition.</p>}
      {previous.answer&&<p>Your earlier response was “{previous.answer}”</p>}
      {previous.values&&<Measurements r={r} figure={figure} values={previous.values} fraction={previous.fraction??1}/>}
    </Fold>}
    <div className="actions">
      {prompt&&<button className="secondary" disabled={!answer.trim()} onClick={()=>record(acknowledge(response))}>
        {response.responded&&<Check size={17}/>}{response.responded?'Keep revision':'Keep response'}</button>}
      <button className={prompt?'link':'secondary'} onClick={start}><FlaskConical size={18}/> {prompt?'Try in the lab':'Explore this setup'}</button>
    </div>
    {response.values&&<div className="stack-tight">
      <p className="small">The explanation follows the original example. Your settings are kept separately.</p>
      <Measurements r={r} figure={figure} values={response.values} fraction={response.fraction??1}/>
      {!section&&(saved?<Link href={'/lab/'+r.id+'?run='+saved}>Open saved run</Link>:<button className="subtle" onClick={save}><Save size={17}/> Save run in notebook</button>)}
    </div>}
    {lab&&<Modal title={r.title} wide close={()=>open(false)}>
      <div className="stack">
        <p>{prompt?.prompt??r.instruction}</p>
        {section?<SectionLab {...action}/>:studio?<CameraLab {...action}/>:<GeneralLab {...action}/>}
      </div>
    </Modal>}
  </div>
}
