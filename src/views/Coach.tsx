import {useId,useLayoutEffect,useMemo,useRef,useState} from 'react'
import type {Attempt} from '../core/study'
import {Link,digits,readable,go,current} from '../core/route'
import {useSaved} from '../core/vault'
import {titleFor} from '../course/catalog'
import {eligible,probeFor,trialReading,alternatives,emptyProbe,guideFor} from '../course/coach'
import type {Probe,ProbeState} from '../course/coach'
import {currentComparison,previousComparisons,reviseComparison,type CoachRecord} from '../course/coach/history'
import {loadRig} from '../rigs'
import {useAsync} from '../ui/controls'
import {Fold,Loader,saveRun} from '../ui/base'

/** Used after a submitted miss only. Nothing here writes a grade or changes a saved setup. */
export function RepairProbe({attempt}:{attempt:Attempt}){
  if(!eligible(attempt))return null
  return <LoadProbe attempt={attempt} key={attempt.id}/>
}
function LoadProbe({attempt}:{attempt:Attempt}){
  const key=[attempt.id,attempt.item.skill,attempt.item.slot,attempt.item.setup??'',attempt.grade.pattern??''].join(':')
  const {value,error,retry}=useAsync(key,()=>probeFor(attempt))
  if(error)return <div className="stack-tight"><p>The follow-up did not load. Your previous work is still saved.</p>
    <button type="button" className="link" onClick={retry}>Try loading the follow-up again</button></div>
  if(value===null)return null
  if(!value)return <Loader label="Opening a short comparison…"/>
  return <SavedProbe attemptId={attempt.id} probe={value} key={value.id}/>
}
function SavedProbe({attemptId,probe:p}:{attemptId:string,probe:Probe}){
  const start=useMemo(()=>emptyProbe(p),[p])
  const [entry,save]=useSaved<CoachRecord>('coach:'+p.skill+':'+attemptId,start)
  const reply=currentComparison(p,entry)
  const previous=previousComparisons(p,entry)
  return <>
    <ProbeQuestion attemptId={attemptId} probe={p} reply={reply}
      set={next=>save(latest=>reviseComparison(p,latest,reply,next))}/>
    {previous.length>0&&<PriorChecks skill={p.skill} rows={previous}/>}
  </>
}
function PriorChecks({skill,rows}:{skill:string,rows:ProbeState[]}){
  const {value,error,retry}=useAsync(skill,()=>guideFor(skill))
  return <Fold title="Earlier comparisons on this answer">
    {error?<div className="stack-tight"><p>Your choices are saved. The earlier questions couldn’t load.</p>
      <button className="link" onClick={retry}>Try loading the questions again</button></div>
      :value===undefined?<Loader label="Opening earlier questions…"/>:
      rows.map(row=>{
        const p=value?.probes.find(v=>v.id===row.probe)
        if(!p)return <p key={row.probe}>An earlier comparison is missing from this edition. Your response is still in your export.</p>
        return <div className="stack-tight head-rule" key={row.probe}>
          <strong>{p.question}</strong>
          <p>You chose “{row.choice==='a'?p.right:row.choice==='b'?p.other:'I’m not sure yet'}”</p>
          {row.checked?<p>{p.explanation}</p>:<small>You left this comparison before checking your choice.</small>}
        </div>
      })}
  </Fold>
}
export function ProbeQuestion({attemptId,probe:p,reply:s,set}:{
  attemptId:string,probe:Probe,reply:ProbeState,set:(next:ProbeState)=>void
}){
  const name=useId()
  const responses=alternatives(attemptId,p)
  const [read,show]=useState(false)
  const compare=useRef<HTMLDivElement>(null)
  const choices=useRef<HTMLFieldSetElement>(null)
  const action=useRef<'compare'|'retry'|null>(null)
  useLayoutEffect(()=>{
    // Restore focus only after a local action replaces the active button.
    // Resuming a saved check on another page must never steal focus.
    if(s.checked&&action.current==='compare')compare.current?.focus()
    if(!s.checked&&action.current==='retry')choices.current?.querySelector('input')?.focus()
    if(!s.checked)show(false)
    action.current=null
  },[s.checked])
  return <section className="stack guide problem head-rule" aria-labelledby={name+'-title'}>
    <h2 id={name+'-title'}>Check one step</h2>
    <div className="guide-question">
      <fieldset ref={choices} aria-describedby={s.checked?undefined:name+'-note'}><legend>{p.question}</legend>
        <div className="choices">{responses.map(({value,label})=><label key={value}>
          <input name={name} type="radio" checked={s.choice===value} disabled={s.checked} onChange={()=>set({...s,choice:value})}/>
          <span>{label}</span>
        </label>)}</div>
      </fieldset>
    </div>
    {!s.checked?<div className="actions">
      <button type="button" className="secondary" disabled={!s.choice} onClick={()=>{action.current='compare';set({...s,checked:true})}}>Compare my reasoning</button>
      <small id={name+'-note'}>This check is ungraded.</small>
    </div>:<>
      <div className="inkline stack-tight" role="status" ref={compare} tabIndex={-1}>
        <p>{s.choice==='a'?'That fits. ':s.choice==='b'?'Compare your prediction with the result. ':''}<strong>{p.right}</strong></p>
        <p>{p.explanation}</p>
      </div>
      <p>{p.next}</p>
      <Fold title="Check a simulated reading" whenOpened={()=>show(true)}>{read&&<Witness probe={p}/>}</Fold>
      <div className="actions">
        <Link href={'/lab/'+p.skill}>Try the experiment</Link>
        <Link href={'/lesson/'+p.skill+'?step=explain'}>Review {titleFor(p.skill)}</Link>
        <button type="button" className="link" onClick={()=>{action.current='retry';set(emptyProbe(p))}}>Try the comparison again</button>
      </div>
    </>}
  </section>
}
function Witness({probe:p}:{probe:Probe}){
  const {value,error,retry}=useAsync(p.id,async()=>{
    const rig=await loadRig(p.skill)
    return {rig,...trialReading(rig,p)}
  })
  if(error)return <div className="stack-tight"><p>The simulated reading is unavailable.</p>
    <button type="button" className="link" onClick={retry}>Retry the reading</button></div>
  if(!value)return <Loader label="Checking the experiment…"/>
  const {rig,settings,at,reading,warning}=value
  const takeToLab=()=>{
    const id=saveRun(p.skill,'Coach · '+reading.label,settings,{time:at,route:current()})
    if(id)go('/lab/'+p.skill+'?run='+id+'&at=reading')
  }
  return <div className="stack-tight">
    <p><b>{reading.label}</b> · {digits(reading.value,reading.digits)} {reading.unit}</p>
    <ul>{rig.controls.map(c=><li key={c.key}>{c.label} · {c.options?.[settings[c.key]]??(readable(settings[c.key],8)+(c.unit?' '+c.unit:''))}</li>)}
      <li>Run position · {readable(at*100,3)}%</li>
    </ul>
    {warning&&<p>{warning}</p>}
    <p>{rig.sign}</p>
    <p>{rig.assumptions}</p>
    <button className="secondary" onClick={takeToLab}>Save this reading and open the lab</button>
  </div>
}
