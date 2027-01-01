import {useEffect,useId,useMemo,useState} from 'react'
import type {ReactNode} from 'react'
import {ArrowDown,ArrowRight,Check,ChevronDown,ChevronLeft,ChevronRight,ChevronsLeft,ChevronsRight,Maximize2,Pause,Play,RotateCcw} from 'lucide-react'
import type {Rig,Result,Control,Values,Plot} from '../rigs/types'
import {drawCamera} from '../rigs/camera'
import {Link,digits,readable} from '../core/route'
import {useSaved,usePrefs} from '../core/vault'
import {Canvas,Fold,Modal,Slider,useSize} from './base'
import {panAcross} from './pan'
import {Equation} from './math'
import {Select,useTransport} from './controls'
import {SampleGraph} from './SampleGraph'
import {stationName,traceKind} from './trace'
import './rig.css'

type BenchState={values:Values,t:number,view:'machine'|'diagram',baseline:Values|null,baselineTitle:string,explode:number,azimuth:number}
export const benchKey=(id:string)=>'lab:'+id
export function freshBench(r:Rig):BenchState{return {values:r.defaults,t:1,view:'machine',baseline:null,baselineTitle:'',explode:0,azimuth:24}}
export function useBench(r:Rig,key=benchKey(r.id)){
  const [state,set]=useSaved<BenchState>(key,freshBench(r))
  const [message,warn]=useState(''),[revision,refresh]=useState(0)
  const patch=(delta:Partial<BenchState>)=>set(old=>({...old,...delta}))
  const playback=useTransport(state.t,r.duration,t=>patch({t}),key)
  const values=useMemo(()=>{try{return r.normalize(state.values)}catch{return r.defaults}},[r,state.values])
  const commit=(next:Values,t:number,more?:Partial<BenchState>)=>{
    try{
      const v=r.normalize(next);r.solve(v,t)
      if(playback.playing)playback.pause()
      patch({values:v,t,...more});warn('')
      return true
    }catch(e){warn(e instanceof Error?e.message:'This combination is outside the model. Try a preset.');return false}
  }
  const apply=(next:Values,t=1,more?:Partial<BenchState>)=>{
    if(commit(next,t,more))refresh(n=>n+1)
  }
  const change=(key:string,value:number)=>{commit({...values,[key]:value},playback.t)}
  const reset=()=>{playback.pause();playback.speed(1);set(freshBench(r));warn('');refresh(n=>n+1)}
  const results=useMemo(()=>{
    try{return {result:r.solve(values,playback.t),reference:state.baseline?r.solve(state.baseline,playback.t):null}}
    catch(e){return {result:r.solve(r.defaults),reference:null,problem:e instanceof Error?e.message:'That run is outside the model.'}}
  },[r,values,state.baseline,playback.t])
  return {rig:r,state,values,patch,playback,apply,change,reset,revision,...results,message:message||results.problem}
}
export type Bench=ReturnType<typeof useBench>
export function MetricList({result,baseline}:{result:Result,baseline?:Result|null}){
  return <dl className="ledger">
    {result.metrics.map(m=>{
      const old=baseline?.metrics.find(v=>v.key===m.key)
      return <div key={m.key}><dt>{m.label}</dt><dd>{digits(m.value,m.digits)} <span className="mini">{m.unit}</span></dd>
        {old&&<dd style={{font:'inherit',letterSpacing:'inherit'}}><small>Before {digits(old.value,m.digits)} {old.unit}</small></dd>}</div>
    })}
  </dl>
}
export function ValueInput({spec,value,change,revision}:{spec:Control,value:number,change:(v:number)=>void,revision?:number}){
  if(spec.options)return <label className="field">{spec.label}
    <select value={value} onChange={e=>change(Number(e.target.value))}>
      {spec.options.map((o,i)=><option value={i} key={i}>{o}</option>)}
    </select>
  </label>
  return <Slider edit label={spec.label} min={spec.min} max={spec.max} step={spec.step} value={value} unit={spec.unit} set={change} workshop={revision===undefined?undefined:{revision,integer:spec.integer}}/>
}
export function Inputs({b,first=false,presets=true}:{b:Bench,first?:boolean,presets?:boolean}){
  const {rig:r,values,change,apply,reset}=b
  return <div className="stack inputs">
    {r.controls.slice(0,first?1:undefined).map(c=><ValueInput key={c.key} spec={c} value={values[c.key]} revision={b.revision} change={v=>change(c.key,v)}/>)}
    {b.message&&<p role="alert">{b.message} Previous values kept.</p>}
    {!first&&presets&&r.presets.length>0&&<Fold title="Load a preset"><div className="actions">
      {r.presets.map(p=><button key={p.name} className="link" onClick={()=>apply(p.values)}>{p.name}</button>)}
    </div></Fold>}
    {!first&&<button className="subtle" onClick={reset}><RotateCcw size={17}/> Reset experiment</button>}
  </div>
}
export function RigPlayback({b}:{b:Bench}){
  const p=b.playback
  const replay=p.rate<0?p.t<=.0001:p.t>=.9999
  return <div className="rigplay">
    <div className="row"><button aria-label={p.playing?'Pause':replay?'Replay':'Play'} className="icon" onClick={p.toggle}>{p.playing?<Pause size={20}/>:replay?<RotateCcw size={20}/>:<Play size={20}/>}</button>
    <input type="range" min={0} max={1} step=".001" value={p.t} aria-label="Run position" aria-valuetext={digits(100*p.t,1)+' percent'} onChange={e=>p.seek(e.currentTarget.valueAsNumber)}/>
    <output aria-live="off">{readable(100*p.t,1)}%</output></div>
    <div className="between"><button className="subtle" title={p.rate<0?'Switch to forward playback':'Switch to reverse playback'} onClick={()=>{p.speed(-p.rate);if(!p.playing)p.seek(p.rate>0&&p.t===0?1:p.rate<0&&p.t===1?0:p.t)}}>{p.rate<0?<ChevronsLeft/>:<ChevronsRight/>}{p.rate<0?'Reverse':'Forward'}</button>
      <Select label="Playback speed" value={Math.abs(p.rate)} set={v=>p.speed(Math.sign(p.rate)*v)} options={[[.25,'¼×'],[.5,'½×'],[1,'1×']]}/>
    </div>
  </div>
}
function FigureDetail({children}:{children:ReactNode}){
  const [ref,{width}]=useSize<HTMLDivElement>()
  const [fit,toggle]=useState(false),[offset,move]=useState(0)
  const note=useId()
  // The dialog loses space to its margin and padding. Give small displays
  // a true enlarged drawing, plus a quick way to see the whole assembly.
  const detail=Math.min(864,Math.max(720,Math.round(width*2.68)))
  const narrow=width>0&&width<detail,pan=narrow&&!fit
  const shift=(direction:number)=>{
    if(ref.current)ref.current.scrollBy({left:direction*Math.floor(.72*width)})
  }
  return <div className="stack-tight">
    {narrow&&<div className="between detail-bar">
      <button className="link" type="button" onClick={()=>{toggle(!fit);move(0)}}>{fit?'Enlarge drawing':'Fit drawing'}</button>
      {pan&&<div className="row tight">
        <span id={note} className="sr">Swipe across the drawing or use the left and right arrow keys to pan.</span>
        <button type="button" className="icon" aria-label="Pan drawing left" aria-disabled={offset<=0} onClick={()=>shift(-1)}><ChevronLeft/></button>
        <span className="detail-track" aria-hidden="true"><i style={{width:(100*width/detail)+'%',left:(100*offset/detail)+'%'}}/></span>
        <button type="button" className="icon" aria-label="Pan drawing right" aria-disabled={offset>=detail-width-1} onClick={()=>shift(1)}><ChevronRight/></button>
      </div>}
    </div>}
    <div ref={ref} className="rig-inspection" role="region" aria-label="Figure detail" aria-describedby={pan?note:undefined}
      tabIndex={pan?0:undefined} onKeyDown={panAcross} onScroll={e=>move(e.currentTarget.scrollLeft)}>
      <div style={{minWidth:fit?undefined:detail}}>{children}</div>
    </div>
  </div>
}
export function Instrument({b,only=false}:{b:Bench,only?:boolean}){
  const {state:s,rig:r,values:v,reference,playback,result}=b
  const [large,enlarge]=useState(false)
  const [prefs]=usePrefs()
  const view=prefs.detail==='diagram'?'diagram':s.view
  // A reading-only view hides the picture temporarily. The saved run
  // retains its mechanical view, position, camera and comparison.
  const [tableFor,read]=useState<string|null>(null)
  const table=!only&&tableFor===r.id
  type View='machine'|'diagram'|'readings'
  const options:[View,string][]=prefs.detail==='diagram'
    ?[['diagram','Diagram'],['readings','Readings only']]
    :[['machine','Machine'],['diagram','Diagram'],['readings','Readings only']]
  function changeView(next:View){
    read(next==='readings'?r.id:null)
    if(next!=='readings'&&prefs.detail!=='diagram'&&next!==s.view)b.patch({view:next})
  }
  const picture=<div className="rig-art surface">
    <Canvas label={result.description} quality={prefs.detail==='auto'?2:1} draw={(c,w,h)=>{
      if(r.id==='06-03'&&view==='machine')drawCamera(c,w,h,{edge:!!v.edge,position:v.position*playback.t,magnification:v.magnification,flip:!!v.flip,explode:s.explode,loupe:false})
      else r.draw(c,w,h,v,playback.t,{reduced:playback.reduced,view,baseline:s.baseline??undefined,explode:s.explode,azimuth:s.azimuth})
    }}/>
  </div>
  return <div className="stack instrument">
    <div>
      <div className="between rig-heading">
        {!only&&<Select<View> label="View" value={table?'readings':view} set={changeView} options={options}/>}
        <div className="between">
          <span className="caption">Simulation{!table&&r.id==='06-03'?' · sag ×'+v.magnification:''}</span>
          {!table&&<button type="button" className="subtle enlarge-rig" aria-label="Enlarge figure" aria-haspopup="dialog"
            onClick={e=>{e.currentTarget.focus({preventScroll:true});enlarge(true)}}><Maximize2 size={16}/> Enlarge</button>}
        </div>
      </div>
      {!table&&picture}
    </div>
    {result.warning&&<p className="inkline" role="status">{result.warning}</p>}
    <MetricList result={result} baseline={reference}/>
    {!only&&<><RigPlayback b={b}/>
      {!table&&(r.assembly||r.id==='06-03')&&view==='machine'&&<div className="stack-tight">
        <Slider label="Assembly separation" value={s.explode} min={0} max={1} step={.01} set={explode=>b.patch({explode})} format={v=>v===1?'Exploded':v===0?'Assembled':digits(100*v,0)+'%'}/>
        {r.id!=='06-03'&&<Slider label="Viewing angle" value={s.azimuth} min={12} max={45} set={azimuth=>b.patch({azimuth})} unit="°"/>}
      </div>}
      <p>{result.description}</p>
    </>}
    {large&&<Modal title={r.title} wide close={()=>enlarge(false)}><div className="stack"><FigureDetail>{picture}</FigureDetail><RigPlayback b={b}/><p>{result.description}</p></div></Modal>}
  </div>
}
export function TableReadout({plot,playing=false}:{plot:Plot,playing?:boolean}){
  const {series,comparison,landmark}=plot
  const independent=comparison?.by==='trace'
  const [selection,set]=useState<number[]|'event'>([])
  const [all,expand]=useState(false)
  const key=plot.title+'|'+series.map(s=>s.label).join('|')
  useEffect(()=>{set([])},[key])
  function index(i:number){
    const row=selection==='event'?landmark?.index:selection[independent?i:0]
    return Math.min(row??0,series[i].points.length-1)
  }
  function select(i:number,next:number){
    const rows=selection==='event'?[]:selection.slice()
    rows[i]=next
    set(rows)
  }
  const value=(n:number)=>Math.abs(n)<.00001&&n!==0||Math.abs(n)>1e6?n.toExponential(3):readable(n,6)
  return <div className="stack-tight">
    <h3 className="minor">{plot.title}</h3>
    <SampleGraph plot={plot} index={index} select={select}/>
    {comparison&&<p className="caption">{comparison.note}</p>}
    {series.map((s,i)=>(independent||!i)&&s.points.length>1&&
      <Slider key={s.label} label={independent?s.label+' sample':'Sample'} min={1} max={s.points.length} step={1} value={index(i)+1} set={v=>select(i,v-1)}/>)}
    {landmark&&<div className="actions">
      <button type="button" className="link" aria-pressed={selection==='event'}
        onClick={()=>set(selection==='event'?[landmark.index]:'event')}>Follow {landmark.label.toLowerCase()}</button>
      {index(0)===landmark.index&&<small>{landmark.label} · sample {landmark.index+1}</small>}
    </div>}
    <div className="scroll" role="region" aria-label={'Data for '+plot.title} tabIndex={0} onKeyDown={panAcross}><table aria-label={plot.title+' · selected sample'}><thead><tr><th scope="col">Trace</th><th scope="col">{plot.xLabel}</th><th scope="col">{plot.yLabel}</th></tr></thead>
      <tbody aria-live={playing?'off':'polite'} aria-atomic="true">{series.map((s,i)=>{
        const at=index(i),pair=s.points[at],label=stationName(traceKind(plot),s,i,at)
        return <tr key={i}><th scope="row">{s.label}{label&&<small> · {label}</small>}</th><td>{pair?value(pair[0])+' '+plot.xUnit:'—'}</td><td>{pair?value(pair[1])+' '+plot.yUnit:'—'}</td></tr>
      })}</tbody>
    </table></div>
    <details className="fold" onToggle={e=>expand(e.currentTarget.open)}>
      <summary>All sample values<ChevronDown size={17} aria-hidden="true"/></summary>
      {all&&<>
        <p className="caption">Samples follow each trace in order. A returning curve may visit the same horizontal coordinate twice.</p>
        {series.map((s,i)=><div key={i} className="scroll table-series" role="region" tabIndex={0} aria-label={s.label}>
          <table><caption>{s.label}</caption><thead><tr><th scope="col">#</th><th scope="col">{plot.xLabel} {plot.xUnit}</th><th scope="col">{plot.yLabel} {plot.yUnit}</th></tr></thead>
            <tbody>{s.points.map(([x,y],row)=><tr key={row} aria-current={index(i)===row||undefined}><th scope="row">{row+1}{stationName(traceKind(plot),s,i,row)&&<small> · {stationName(traceKind(plot),s,i,row)}</small>}{landmark?.index===row&&<small> · {landmark.label}</small>}</th><td>{value(x)}</td><td>{value(y)}</td></tr>)}</tbody>
          </table></div>)}
      </>}
    </details>
  </div>
}
export function ModelNote({r,links=true}:{r:Rig,links?:boolean}){
  return <div className="stack">
    <h2 className="subhead">Inside the calculation</h2>
    <Equation value={r.formula} wrap/>
    <p>{r.symbols}</p><p>{r.derive}</p>
    <div className="folds">
      <Fold title="Assumptions and signs"><p>{r.assumptions}</p><p>{r.sign}</p></Fold>
      <Fold title="When would this be wrong?"><p>{r.counterexample}</p><p>{r.limit}</p></Fold>
      <Fold title="Engineering references"><ul>{r.sources.map(s=><li key={s.url}><a rel="noreferrer" target="_blank" href={s.url}>{s.label}</a></li>)}</ul></Fold>
    </div>
    {links&&<div className="actions"><Link href={'/reference/'+r.id}>Use the calculator <ArrowRight size={16}/></Link><Link href={'/lesson/'+r.id+'/text'}>Read the lesson</Link></div>}
  </div>
}
