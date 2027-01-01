import {useState} from 'react'
import {Link,go} from '../../../core/route'
import {useSaved,useVault} from '../../../core/vault'
import {Tag} from '../../../ui/base'
import {designPrompts,trialPrompts} from './content'
import {currentArticle,type Forecast,type First} from './validation'
import type {AssemblyResult} from './model'
import {forecastReadings,initialForecast,recordKeys,url,hours,signed,entry} from './record'
import {Methods} from './Sheets'

export function Predict({r}:{r:AssemblyResult}){
  const db=useVault()
  const k=recordKeys(r.id)[r.condition]
  const [d,edit]=useSaved<Forecast>(k.rough,initialForecast)
  const [message,explain]=useState('')
  const [tried,mark]=useState(false)
  const proposed=db.get<First>(k.first)
  const scan=r.condition==='scan'
  const helped=()=>d.help||db.get(k.method)===true
  function assist(){
    if(!db.get(k.first)&&!db.get(k.method))db.put(k.method,true)
  }
  const prompt=(scan?designPrompts:trialPrompts)[0]
  const instruction=scan?'How long will bearing A last at this duty?':'How much of the 80 µm allowance remains?'
  const label=scan?'Bearing A life (h)':'Guarded margin (µm)'
  const explanation=scan?'Report the basic rating life to the nearest hour.':'Subtract the lag, datum and trigger bounds and one comparison reserve. Use a negative margin for a shortfall. Round to 0.01 µm.'
  if(proposed)return <SavedForecast r={r} f={proposed}/>
  const reading=forecastReadings(r,d)
  function seal(skipped:boolean){
    mark(true)
    if(!skipped&&(reading.fault||reading.issue||!d.reason.trim())){
      explain('Check the highlighted fields. You can open the calculation without a forecast.')
      return
    }
    if(!db.put<First>(k.first,{...d,help:helped(),skipped})){
      explain('This forecast could not be recorded. Check browser storage and try again.')
      return
    }
    db.put(currentArticle,r.id)
    go(url(r.id,r.condition,skipped?'calculation':'feedback'))
  }
  return <section id="forecast" className="head-rule ax-pair">
    <div className="stack">
      <Tag>{r.trial} / {r.pullN} N</Tag>
      <h2>{instruction}</h2>
      <p>{prompt}</p>
      <p>{scan?designPrompts[1]:'The cable pull rises by 6 N. The return tension stays at 50 N. Recalculate the transverse load, the twist and the lag at the same mark.'}</p>
      <small>{helped()?'You opened the method. This forecast will be marked as guided.':'Opening the method marks this forecast as guided. You can still make your own calculation.'}</small>
      <Methods opened={assist}/>
    </div>
    <form className="stack ax-form" onSubmit={e=>{e.preventDefault();seal(false)}} noValidate>
      <label className="field">Prediction and reasoning
        <textarea maxLength={1200} rows={4} value={d.reason} required aria-invalid={tried&&!d.reason.trim()}
          onChange={e=>{const reason=e.target.value;edit(s=>({...s,reason}))}}/>
        {tried&&!d.reason.trim()&&<small>Describe the change you expect and why.</small>}
      </label>
      <label className="field">Signed reaction at B (N)
        <small>Force on the shaft. Use +X from the drawing. Round to 0.1 N.</small>
        <input type="text" required maxLength={36} value={d.force} aria-invalid={!!(tried&&reading.fault)}
          onChange={e=>{const force=e.target.value;edit(s=>({...s,force}))}}/>
        {tried&&reading.fault&&<small>{reading.fault}</small>}
      </label>
      <label className="field">{label}
        <small>{explanation}</small>
        <input type="text" maxLength={36} required value={d.estimate} aria-invalid={!!(tried&&reading.issue)}
          onChange={e=>{const estimate=e.target.value;edit(s=>({...s,estimate}))}}/>
        {tried&&reading.issue&&<small>{reading.issue}</small>}
      </label>
      <small>Use a decimal point and omit thousands separators. You can include a unit. The first forecast stays with this trial.</small>
      {message&&<p role="alert">{message}</p>}
      <div className="actions">
        <button className="primary">Check my prediction</button>
        <button type="button" className="link" onClick={()=>seal(true)}>Continue without a prediction</button>
      </div>
    </form>
  </section>
}

function SavedForecast({r,f}:{r:AssemblyResult,f:First}){
  const scan=r.condition==='scan'
  const hints=forecastReadings(r,f)
  const status=(ok:boolean)=>ok?'Agrees':'Check again'
  return <section id="forecast" className="ax-receipt stack">
    <div id="feedback"><Tag>{r.trial} / {f.skipped?'Prediction skipped':f.help?'Guided forecast':'First forecast'}</Tag></div>
    {f.reason&&<p className="ax-own">{f.reason}</p>}
    {!f.skipped&&<div className="ax-pair">
      <div className="stack-tight">
        <h3>Reaction at B · {status(hints.forceOK)}</h3>
        <p>Your entry · <b>{entry(f.force,hints.normalizedForce,'N')}</b></p>
        <p>Calculated · {signed(r.reactionBN,0)} N</p>
        <p>{hints.forceHint}</p>
      </div>
      <div className="stack-tight">
        <h3>{scan?'Bearing life':'Position margin'} · {status(hints.estimateOK)}</h3>
        <p>Your entry · <b>{entry(f.estimate,hints.normalizedEstimate,scan?'h':'µm')}</b></p>
        <p>Calculated · {scan?hours(r.lifeAH):signed(r.marginUm)+' µm'}</p>
        <p>{hints.estimateHint}</p>
      </div>
    </div>}
    {f.skipped&&<p>The calculation is available below. This trial has no independent forecast.</p>}
    <Link href="#calculation">Read the six checks</Link>
  </section>
}
