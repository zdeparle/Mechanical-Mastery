import {useEffect,useId,useState} from 'react'
import {convertQuantity,unitChoices} from '../bank/units'
import {magnitude,measurement,preferredUnit,readingUnit,readSetting,unitName} from '../core/measurement'
import {Link} from '../core/route'
import {useSaved} from '../core/vault'
import type {DisplayUnits} from '../core/measurement'
import type {Control} from '../rigs/types'
import {Fold,Slider} from '../ui/base'
import {ValueInput,type Bench} from '../ui/rig'
import './calculator.css'

type UnitProps={base:string,current:string,label:string,choose:(unit:string)=>void}
function UnitMenu({base,current,label,choose}:UnitProps){
  const options=unitChoices(base)
  if(options.length===1)return <span className="mono">{unitName(base)}</span>
  return <select aria-label={label} value={current} onChange={e=>choose(e.target.value)}>
    {options.map(u=><option key={u} value={u}>{unitName(u)}</option>)}
  </select>
}
function Entry({b,c,units,choose}:{b:Bench,c:Control,units:DisplayUnits,choose:(unit:string)=>void}){
  const id=useId()
  const unit=preferredUnit(c.unit,units['i.'+c.key])
  const [draft,edit]=useState<string>()
  const [error,warn]=useState('')
  const v=b.values[c.key]
  const ticks=(v-c.min)/c.step
  const betweenSteps=Math.abs(ticks-Math.round(ticks))>1e-9
  // A solver result can replace an invalid entry from another part of this page.
  useEffect(()=>{edit(undefined);warn('')},[v])
  const format=(x:number)=>magnitude(convertQuantity(x,c.unit,unit),12)
  const label=(x:number)=>format(x)+(unit?' '+unit:'')
  const cancel=()=>{edit(undefined);warn('')}
  const apply=(x:number)=>{
    cancel()
    b.apply({...b.values,[c.key]:x},b.playback.t)
  }
  const commit=()=>{
    if(draft===undefined)return
    const result=readSetting(c,draft,unit)
    if(result.value===undefined){warn(result.error);return}
    apply(result.value)
  }
  return <div className="measurement stack-tight">
    <label htmlFor={id}>{c.label}</label>
    <div className="measurement-fields">
      <input id={id} aria-label={c.label+' value'} type="text" value={draft??format(v)}
        autoComplete="off" spellCheck={false} aria-invalid={!!error} aria-describedby={id+'-help'} maxLength={100}
        onFocus={e=>e.currentTarget.select()}
        onChange={e=>{edit(e.target.value);warn('')}}
        onBlur={commit}
        onKeyDown={e=>{
          if(e.key==='Escape'){cancel();e.preventDefault()}
          if(e.key==='Enter'){e.preventDefault();commit()}
        }}/>
      <UnitMenu base={c.unit} current={unit} label={c.label+' input unit'} choose={u=>{cancel();choose(u)}}/>
    </div>
    <small id={id+'-help'}>{error?<span role="alert">{error} Previous value kept. Press Escape to restore it.</span>:
      (c.integer?'Whole numbers from ':'Range ')+format(c.min)+' to '+label(c.max)}
      {!error&&betweenSteps&&' This calculation keeps the value between slider steps. Moving the slider selects a step.'}</small>
    <input type="range" aria-label={c.label+' adjustment'} min={c.min} max={c.max} step={c.step}
      value={v} aria-valuetext={label(v)} onChange={e=>apply(e.currentTarget.valueAsNumber)}/>
  </div>
}

export function Measure({b}:{b:Bench}){
  const {rig:r,result,reference}=b
  const [units,set]=useSaved<DisplayUnits>('units:'+r.id,{})
  const update=(key:string)=>(unit:string)=>set(s=>({...s,[key]:unit}))
  const [reset,count]=useState(0)
  return <section className="stack head-rule">
    <h2 id="calculator" tabIndex={-1}>Calculator</h2>
    <small>These readings come from the model. Change the display units without changing the physical setup.</small>
    <dl className="measurements" aria-label="Calculated readings">
      {result.metrics.map(m=>{
        const prior=reference?.metrics.find(a=>a.key===m.key)
        const {value,unit,before,delta,deltaUnit}=measurement(r.id,m,units['o.'+m.key],prior)
        const oldUnit=prior&&readingUnit(r.id,prior)
        const original=prior&&prior.unit!==m.unit&&oldUnit!==unit?magnitude(prior.value,8)+' '+oldUnit:undefined
        return <div className="measurement" key={m.key}>
          <dt>{m.label}</dt>
          <dd className="measurement-fields"><span className="reading-value">{magnitude(value,8)}</span>
            <UnitMenu base={readingUnit(r.id,m)} current={unit} label={m.label+' output unit'} choose={update('o.'+m.key)}/>
          </dd>
          {before!==undefined&&delta!==undefined&&<dd><small>
            Before {original?original+' ('+magnitude(before,8)+' '+unit+')':magnitude(before,8)+' '+unit} · Change {delta>0?'+':''}{magnitude(delta,7)} {deltaUnit}
          </small></dd>}
        </div>
      })}
    </dl>
    <p aria-live="polite">{result.description}</p>
    {result.warning&&<p className="inkline">{result.warning}</p>}
    <p>{result.feedback}</p>
    <div className="actions">
      <button type="button" className="secondary" onClick={()=>b.patch({baseline:b.state.baseline?null:b.values,baselineTitle:b.state.baseline?'':'Calculator settings'})}>{b.state.baseline?'Clear baseline':'Compare with these values'}</button>
      <button type="button" className="link" onClick={()=>{set({});count(n=>n+1)}}>Restore original units</button>
    </div>
    <h3>Inputs</h3>
    <p className="caption">Type a value in the selected unit or include a unit after the number. Press Enter or leave the field to apply it. Use a decimal point.</p>
    <Slider label="Run position" min={0} max={1} step={.001} value={b.playback.t} set={x=>b.playback.seek(x)} format={v=>magnitude(100*v)+'%'}/>
    <small>Run position follows the demonstration. Read any physical time from the model.</small>
    {b.message&&<p role="alert">{b.message} Previous values kept.</p>}
    <div className="stack" key={reset}>{r.controls.map(c=>c.options?
      <ValueInput key={c.key} spec={c} value={b.values[c.key]} change={x=>b.apply({...b.values,[c.key]:x},b.playback.t)}/>:
      <Entry key={c.key} c={c} b={b} units={units} choose={update('i.'+c.key)}/>
    )}</div>
    {r.presets.length>0&&<Fold title="Load a preset"><div className="actions">{r.presets.map(p=>
      <button type="button" key={p.name} className="link" onClick={()=>{b.apply(p.values);count(n=>n+1)}}>{p.name}</button>)}</div></Fold>}
    <div className="actions">
      <button type="button" className="link" onClick={()=>{b.reset();count(n=>n+1)}}>Reset calculation</button>
      <Link className="link" href={'/reference/'+r.id+'#calculator'}>Check readings</Link>
    </div>
  </section>
}
