import {slots} from '../../bank/types'
import type {Slot} from '../../bank/types'
import type {Rig,Values} from '../../rigs/types'

export type Foundation={skill:string,reason:string}
export type Trial={
  /** Sparse inputs in the rig's display units. Unspecified values use its defaults. */
  inputs:Values
  /** Position in the simulated trace, not necessarily a time. */
  at:number
  metric:string
  unit:string
  /** Independent reference used by the authoring checks. Never a learner answer key. */
  expected:number
}
type Fork={
  topic:string
  patterns:string[]
  question:string
  right:string
  other:string
  explanation:string
  next:string
  trial:Trial
  prerequisite?:Foundation
}
export type Probe=Fork&{skill:string,id:string}
export type Guide={skill:string,probes:Probe[],topics:Record<Slot,string>}
export const via=(skill:string,reason:string):Foundation=>({skill,reason})
export const trial=(inputs:Values,metric:string,expected:number,unit:string,at=1):Trial=>({inputs,at,metric,expected,unit})
export function ask(patterns:string,question:string,right:string,other:string,explanation:string,next:string,witness:Trial,prerequisite?:Foundation):Fork {
  const tags=patterns.split(' ')
  return {topic:tags[0],patterns:tags,question,right,other,explanation,next,trial:witness,prerequisite}
}
/** A broadly useful question for an ambiguous response. No error label is assigned. */
export function compare(...args:Parameters<typeof ask>):Fork{
  return {...ask(...args),patterns:[]}
}
/** Topics follow the bank's public family order. Keep this editorial choice explicit.
 * A broad comparison never depends on the wording, answer, form, or seed of a test. */
export function guide(skill:string,subjects:string,foundation:Foundation|undefined,...forks:Fork[]):Guide {
  const list=subjects.split(' ')
  if(list.length!==slots.length||list.some(name=>!forks.some(f=>f.topic===name)))throw Error('Unknown comparison in '+skill)
  const topics=Object.fromEntries(slots.map((slot,i)=>[slot,list[i]])) as Guide['topics']
  const probes=forks.map(p=>({...p,skill,id:skill+'-'+p.topic,prerequisite:p.prerequisite??foundation}))
  return {skill,probes,topics}
}
export function trialReading(rig:Rig,probe:Probe){
  if(probe.skill!==rig.id)throw Error('Choose the matching experiment.')
  const {inputs,at,metric,unit}=probe.trial
  const settings=rig.normalize(inputs)
  const result=rig.solve(settings,at)
  const reading=result.metrics.find(m=>m.key===metric)
  if(!reading||reading.unit!==unit||!Number.isFinite(reading.value))throw Error('This reading is unavailable.')
  return {settings,reading,at,warning:result.warning}
}
