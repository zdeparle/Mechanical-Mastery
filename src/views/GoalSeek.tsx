import {useEffect,useMemo,useRef,useState} from 'react'
import {targets} from '../course/targets'
import {parseQuantity} from '../bank/units'
import {probeFor,seek,targetTolerance,type Trial,type SearchResult} from '../core/inverse'
import {magnitude,readingUnit,readSetting,unitName} from '../core/measurement'
import {contrastFor,intervalUnit,reading,reviewSearch,trialNote} from '../core/inverseFeedback'
import {useSaved} from '../core/vault'
import {Link} from '../core/route'
import type {Metric} from '../rigs/types'
import type {Bench} from '../ui/rig'
import {Fold} from '../ui/base'
import {Select} from '../ui/controls'

type Goal={version:1,custom:boolean,control:string,metric:string,target:string,trial:string,estimate:string}

export function GoalSeek({b}:{b:Bench}){
  const goal=targets[b.rig.id]
  const [draft,set]=useSaved<Goal>('target:'+b.rig.id,{version:1,custom:false,control:goal?.input??'',metric:goal?.metric??'',target:'',trial:'',estimate:''})
  const patch=(d:Partial<Goal>)=>set(s=>({...s,...d}))
  const r=b.rig
  const custom=draft.custom
  const choices=r.controls.filter(c=>!c.options)
  const c=choices.find(c=>c.key===(custom?draft.control:goal?.input))??choices[0]
  const end=useMemo(()=>r.solve(r.defaults,1),[r])
  const result=custom?b.result:end
  // Some readings exist only during operation. A missing current value
  // must not hide a target that varying the chosen control can recover.
  const extra=end.metrics.filter(m=>!result.metrics.some(v=>v.key===m.key))
  const available=[...result.metrics,...extra]
  const m=available.find(a=>a.key===(custom?draft.metric:goal?.metric))
  if(!goal)return null
  const v=custom?b.values:r.defaults
  const t=custom?b.playback.t:1
  const context=JSON.stringify([r.id,c.key,m?.key,custom,t,draft.target,...Object.entries(v).filter(([k])=>k!==c.key)])
  return <section className="head-rule stack calculation-note" aria-labelledby="find-setting">
    <h2 id="find-setting" tabIndex={-1}>Find a setting</h2>
    <Select label="Inverse calculation" value={+custom} set={value=>patch({custom:!!value})}
      options={[[0,'Try a case'],[1,'Set your own target']]}/>
    {custom?<div className="stack">
      <p>Choose one input to vary. All other values stay at your current calculator settings, including the run position.</p>
      <label className="field">Change this input
        <select value={c.key} onChange={e=>patch({control:e.target.value,trial:''})}>{choices.map(o=><option key={o.key} value={o.key}>{o.label}</option>)}</select>
      </label>
      <label className="field">Match this reading
        <select value={m?.key??''} onChange={e=>patch({metric:e.target.value,target:''})}>
          {!m&&<option value="">Choose an available reading</option>}
          {available.map(o=><option key={o.key} value={o.key}>{o.label} ({unitName(readingUnit(r.id,o))})</option>)}
        </select>
      </label>
      {r.id==='01-01'&&m?.key==='display'&&<small>The encoder display can switch between meters and millimeters. Include a unit in your target to keep the same length when you change the display.</small>}
      {m&&extra.includes(m)&&<p className="inkline">{m.label} is unavailable at the current setting. The search skips settings with no reading.</p>}
      {!m&&r.id==='07-03'&&draft.metric==='fit'&&<p>Select Simulated release under Reference to restore the fit reading.</p>}
      {!m&&r.id==='11-04'&&draft.metric==='error'&&<p>Select Show fit target under Simulated reference to restore the error reading.</p>}
      {m&&<label className="field">Target in {unitName(readingUnit(r.id,m))}
        <input type="text" maxLength={100} value={draft.target} autoComplete="off" onChange={e=>patch({target:e.target.value})}/>
      </label>}
    </div>:<p>{goal.prompt}</p>}
    {m&&<Search key={context} b={b} draft={draft} metric={m} input={c.key}
      entered={custom?draft.trial:draft.estimate} edit={text=>patch(custom?{trial:text}:{estimate:text})}/>}
    <small>This investigation is ungraded. It leaves your review dates unchanged.</small>
  </section>
}
function Search({b,draft,entered,edit,input,metric:m}:{b:Bench,draft:Goal,entered:string,edit:(s:string)=>void,input:string,metric:Metric}){
  const r=b.rig,goal=targets[r.id],custom=draft.custom
  const fixed=custom?b.values:r.defaults
  const t=custom?b.playback.t:1
  const metric=m.key
  const {control:c,point}=probeFor(r,fixed,t,input,metric)
  const unit=readingUnit(r.id,m)
  const wanted=custom?parseQuantity(draft.target,unit):{value:goal.target}
  const [answer,show]=useState<Trial>()
  const [results,list]=useState<SearchResult>()
  const [error,warn]=useState('')
  const [busy,working]=useState(false)
  const request=useRef<AbortController>(null)
  const review=results&&'value' in wanted?reviewSearch(results,r.id,c,metric,unit,wanted.value):undefined
  const secondary=useMemo(()=>{
    if(!results||results.matches.length<2)return
    const key=input===goal.input&&metric===goal.metric?goal.contrast:undefined
    return contrastFor(r,fixed,t,input,metric,results.matches.slice(0,8),key)
  },[results,r,fixed,t,input,metric,goal])
  useEffect(()=>()=>request.current?.abort(),[])
  const check=()=>{
    if('error' in wanted){warn(wanted.error);return}
    const parsed=readSetting(c,entered)
    if(parsed.value===undefined){warn(parsed.error);return}
    const row=point(parsed.value)
    if(!row){
      warn(r.id==='10-03'&&metric==='f'?'The Darcy factor needs flow. Set a positive flow and a run position after the start.':
        'That setting has no reading for this model. Try a different value.')
      return
    }
    warn('');show(row)
  }
  const search=async()=>{
    if('error' in wanted){warn(wanted.error);return}
    if(request.current)return
    const controller=new AbortController()
    request.current=controller
    working(true);warn('')
    try{
      const checked=answer&&Math.abs(answer.y-wanted.value)<=targetTolerance(wanted.value)
      const found=await seek(c,point,wanted.value,controller.signal,checked?answer.x:fixed[input])
      if(!controller.signal.aborted)list(found)
    }catch{
      if(!controller.signal.aborted)warn('The search could not finish. Check the range and target.')
    }finally{
      if(!controller.signal.aborted)working(false)
      request.current=null
    }
  }
  const apply=(x:number)=>{
    b.apply({...fixed,[c.key]:x},t,b.state.baseline?{}:{baseline:b.values,baselineTitle:'Before applying the setting'})
    const anchor=document.getElementById('calculator')
    anchor?.focus({preventScroll:true})
    anchor?.scrollIntoView({block:'start'})
  }
  const trial=(a:Trial,index?:number)=><div className="stack-tight sub-rule" key={a.x}>
    <p><b>{c.label} · {reading(a.x,c.unit)}</b><br/>{m.label} · {reading(a.y,unit)}</p>
    {'value' in wanted&&<small>{trialNote(a.y,wanted.value,unit,custom?undefined:goal.places)}</small>}
    {secondary&&index!==undefined&&<p>{secondary.label} · {reading(secondary.values[index],secondary.unit)}</p>}
    {a.warning&&<p className="inkline">{a.warning}</p>}
    {(index!==undefined||!review?.examples.some(row=>row.x===a.x))&&
      <button type="button" className="link" onClick={()=>apply(a.x)}>Use {reading(a.x,c.unit)} in the calculator</button>}
  </div>
  const fixedControls=r.controls.filter(o=>o.key!==input)
  return <div className="stack">
    {'value' in wanted&&<p><strong>Target · {m.label}</strong> {reading(wanted.value,unit)}</p>}
    {!custom&&goal.places!==undefined&&<small>The question rounds the reading. Use the model target above for a numerical match.</small>}
    <Fold title="What stays fixed">
      <p>Run position · {magnitude(100*t)}%. {custom?'The search uses the open calculation.':'The case uses the original machine settings. Your calculation stays as it is until you choose a result.'}</p>
      <dl>{fixedControls.map(o=><div key={o.key} className="ruled-row"><dt>{o.label}</dt><dd>{o.options?.[fixed[o.key]]??reading(fixed[o.key],o.unit)}</dd></div>)}</dl>
    </Fold>
    <form className="stack-tight" onSubmit={e=>{e.preventDefault();check()}}>
      <label className="field">Your estimate · {c.label} ({unitName(c.unit)})
        <input name="estimate" type="text" autoComplete="off" maxLength={100} value={entered}
          onChange={e=>{show(undefined);warn('');edit(e.target.value)}}/>
      </label>
      <small>Try {magnitude(c.min)} to {reading(c.max,c.unit)}. You can include an equivalent unit.</small>
      <div className="actions">
        <button className="secondary" type="submit" disabled={!entered.trim()}>Check my estimate</button>
        <button className="link" type="button" disabled={busy} onClick={search}>{busy?'Checking settings…':'Search the range'}</button>
      </div>
    </form>
    {error&&<p role="alert">{error}</p>}
    <div aria-live="polite">{answer&&trial(answer)}</div>
    <div aria-live="polite" aria-atomic="true">
      {review&&<h3>{review.heading}</h3>}
      {review?.note&&<p>{review.note}</p>}
    </div>
    {results&&review&&<div className="stack">
      {review.examples.map(trial)}
      {results.matches.length>8&&<p>Showing the first eight matches in increasing order.</p>}
      {!custom&&results.matches.length>0&&<p className="inkline">{goal.interpret}</p>}
      <small>{results.evaluated} settings checked. {results.rejected>0?results.rejected+' unavailable. ':''}
        {c.integer?'Every allowed whole number was tested.':'The search samples the range and refines possible crossings and turning points. It can miss narrow or disconnected solutions.'}
        {results.limited?' Search limit reached.':''} Tolerance ±{reading(results.tolerance,intervalUnit(unit))}.</small>
      {review.examples.length>0&&!b.state.baseline&&<small>Applying a setting keeps your previous inputs for comparison. Both calculations use the same run position.</small>}
      <Link href={'/lab/'+r.id+'?from=calculator'}>Explore the current calculation in the lab</Link>
    </div>}
  </div>
}
