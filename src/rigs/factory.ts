import { finite, positive, range, transitionGap } from './physics'
import { fixed } from './format'
import { Plate } from './plate'
import type { Control, DrawOptions, Metric, Plot, Point, Preset, Rig, Series, Source, Values } from './types'

export const eq = String.raw
export const control = (key:string,label:string,unit:string,min:number,max:number,step:number):Control =>
  ({key,label,unit,min,max,step})
export const select = (key:string,label:string,...options:string[]):Control =>
  ({key,label,unit:'',min:0,max:options.length-1,step:1,options})
export const count = (key:string,label:string,unit:string,min:number,max:number):Control =>
  ({key,label,unit,min,max,step:1,integer:true})
export const preset = (name:string, values:Values):Preset => ({name, values})
export const metric = (key:string,label:string,unit:string,value:number,digits=2):Metric =>
  ({key,label,unit,value:finite(value),digits})
export function pointSeries(label:string,points:Point[],sampleLabels?:readonly string[]):Series {
  if(sampleLabels&&sampleLabels.length!==points.length)throw RangeError('Use one label per sample.')
  return sampleLabels?{label,points,sampleLabels}:{label,points}
}
export function series(label:string, start:number, end:number, f:(x:number)=>number,n=40):Series {
  return {label,points:Array.from({length:n+1},(_,i):Point=>{
    const x=i===n ? end : start+(end-start)*i/n
    return [x,finite(f(x))]
  })}
}
/** Insert a solved coordinate into a uniformly sampled sweep. Evaluate
 * every trace at the actual coordinate, including an event between ticks.
 * Preserve the endpoints and avoid a duplicate at a coincident grid tick. */
export function eventGrid(start:number,end:number,n:number,at:number,label:string){
  if(finite(end)<finite(start)||!Number.isSafeInteger(n)||n<1)throw RangeError('Choose an increasing sweep with at least one interval.')
  const xs=end===start?[start,end]:Array.from({length:n+1},(_,i)=>i===n?end:start+(end-start)*i/n)
  let landmark:Plot['landmark']
  if(end>start&&finite(at)>=start&&at<=end){
    const index=xs.findIndex(x=>x>=at)
    if(xs[index]!==at){
      const near=[index-1,index].find(i=>i>0&&i<n&&transitionGap(xs[i],at)===0)
      if(near!==undefined)xs[near]=at
      else xs.splice(index,0,at)
    }
    landmark={index:xs.indexOf(at),label}
  }
  return {landmark,trace:(name:string,fn:(x:number)=>number)=>pointSeries(name,xs.map((x):Point=>[x,finite(fn(x))]))}
}
/** Explicit constant reference, evaluated on the same grid as the data.
 * Never interpolate a measured trace or assume that equal endpoints imply a
 * constant quantity. Duplicate abscissas preserve the two sides of a jump. */
type Level={label:string,level:number}
export const level=(label:string,value:number):Level=>({label,level:finite(value)})
export function plot(title:string,xLabel:string,xUnit:string,yLabel:string,yUnit:string,traces:(Series|Level)[],cursor?:number,comparison?:Plot['comparison']):Plot {
  const domain=traces.find((s):s is Series=>'points' in s)
  if(!domain)throw new RangeError('A plot needs at least one sampled trace.')
  const series=traces.map(s=>'level' in s?pointSeries(s.label,domain.points.map(([x]):Point=>[x,s.level])):s)
  return {title,xLabel,xUnit,yLabel,yUnit,series,cursor,...(comparison?{comparison}:{})}
}
export const source = (label:string,url:string):Source=>({label,url})
export const round = fixed
export const fmt = (x:number,digits=2) => Number.isFinite(x)?String(Number(round(x,digits))):'—'
export const pct = (x:number,digits=1)=>fmt(x*100,digits)+'%'
export const lerp = (a:number,b:number,t:number) => a+(b-a)*t
export const cap = (x:number,low=0,high=1) => Math.min(high,Math.max(low,x))

interface RigSpec extends Omit<Rig,'normalize'|'draw'|'solve'|'duration'> {
  duration?: number
  solve:(input:Values,t:number)=>ReturnType<Rig['solve']>
  paint:(p:Plate,input:Values,t:number,options:DrawOptions)=>void
}

/** A single input boundary for playback, assessment, calculator, and lab. */
export function rig(spec:RigSpec):Rig {
  const {controls,defaults,presets,challenge,solve,paint,...rest} = spec
  const normalize = (input:Values):Values => {
    const out:Values={}
    for (const {key,label,min,max,options,integer} of controls) {
      const n=Object.hasOwn(input,key) ? input[key] : defaults[key]
      if ((options||integer) && !Number.isInteger(n)) throw new RangeError(`Choose a whole number for ${label.toLowerCase()}.`)
      if (!Number.isFinite(n) || n<min || n>max) {
        throw new RangeError(`${label} must be between ${min} and ${max}.`)
      }
      out[key]=n
    }
    return out
  }
  return {
    duration:5, ...rest, controls, defaults:normalize({}), normalize,
    presets:presets.map(s=>preset(s.name,normalize(s.values))),
    challenge:challenge && {
      ...challenge, answer:normalize(challenge.answer),alternate:normalize(challenge.alternate),
      check:(v,twist=false)=>challenge.check(normalize(v),twist)
    },
    solve:(input,t=1)=>solve(normalize(input),range(t)),
    draw:(ctx,w,h,input,t=1,options={})=>{
      const v=normalize(input)
      const checked=options.baseline ? {...options,baseline:normalize(options.baseline)} : options
      ctx.save()
      try {
        const plate=new Plate(ctx,positive(w),positive(h),checked)
        paint(plate,v,range(t),checked)
      } finally {ctx.restore()}
    }
  }
}

/** Numeric experiments use the learner's plot/table view as their primary UI.
 * Existing canvas clients can still request the first six live readings.
 * Return the same unrounded solver outputs to plots, grading and comparisons.
 */
export function measurementRig(spec:Omit<RigSpec,'paint'|'presentation'>):Rig {
  return rig({
    ...spec,presentation:'readings',
    paint:(p,v,t,{baseline})=>{
      const {metrics}=spec.solve(v,t)
      const other=baseline?spec.solve(baseline,t).metrics:[]
      p.label('Quantity',45,42,undefined,26,'left')
      if(baseline)p.label('Saved',647,42,undefined,26,'right')
      p.label('Now',910,42,undefined,26,'right')
      metrics.slice(0,6).forEach((m,i)=>{
        const y=110+72*i
        p.text(m.label,45,y,undefined,32,'left',343)
        const was=other.find(r=>r.key===m.key&&r.unit===m.unit)
        if(was)p.value(fmt(was.value,was.digits)+' '+was.unit,647,y,undefined,29,'right',242)
        p.value(fmt(m.value,m.digits)+' '+m.unit,910,y,undefined,32,'right',baseline?242:430)
      })
    }
  })
}
