import {transitionGap} from '../rigs/physics'
import {magnitude} from '../core/measurement'
import {starting} from './engine'
import type {ToolDraft} from './schema'
import type {Case,Values} from './types'

const same=(a:number,b:number)=>Number.isFinite(a)&&Number.isFinite(b)&&transitionGap(a,b)===0
const station=(a:number)=>same(a,1)?1:same(a,0.5)?0.5:a

/** Preserve original entries and the display units for their respective
 * fields. In particular, never reconstruct a length from a rounded label. */
export function turnSection(d:ToolDraft,values:Values):ToolDraft{
  const {width,depth}=d.values
  const display={...d.display,'i.width':d.display['i.width']??width.unit,'i.depth':d.display['i.depth']??depth.unit}
  return {...d,display,values:{...d.values,width:depth,depth:width},baseline:d.baseline??values}
}
export function rotationNote(c:Case,v:Values,saved:Values,loaded:boolean){
  if(!same(v.width,saved.depth)||!same(v.depth,saved.width))return
  const other=c.inputs.filter(f=>!['width','depth','stress-limit','ratio-limit'].includes(f.key))
  if(other.some(f=>!same(v[f.key],saved[f.key])))return
  if(!loaded)return 'There is no bending in this load case. Rotating the section cannot reduce a zero displacement.'
  if(same(v.width,v.depth))return 'A quarter-turn takes a square back to the same section. Its second moment, bending stress and movement stay the same.'
  const h=v.depth/saved.depth
  if(same(h,4))return 'Depth quadruples while width falls to one quarter. With the area fixed, I = Ah²/12 grows sixteenfold. Movement falls to one sixteenth of its original value. The outer surface is four times farther from the neutral axis, so peak stress falls to one quarter. The reactions stay the same.'
  const factor=(q:number)=>magnitude(q,6)+'×'
  if(![h,h*h,1/h,1/(h*h)].every(n=>Number.isFinite(n)&&n>0))return
  return 'The cross-sectional area stays fixed. Vertical depth is '+factor(h)+' the saved depth. Since I = Ah²/12, bending stiffness is '+factor(h*h)+' its saved value. Movement is therefore '+factor(1/(h*h))+' the saved movement. Peak stress is '+factor(1/h)+' the saved stress. The reactions stay the same.'
}

export const railWorkspace='beam:06-03'
export const railPath='/lab/06-03?from=beam'
type Frame={edge:number,position:number,magnification:number,flip:number}
export interface CopiedRail{
  values:Frame
  t:number
  view:'machine'|'diagram'
  baseline:Frame|null
  baselineTitle:string
  explode:number
  azimuth:number
}

/** The shot has fixed supports, span, load, material and two orientations.
 * A general beam can only cross to it if all those conditions match. */
export function cameraFrame(v?:Values|null):Frame|undefined{
  if(!v||!same(v.span,1)||!same(v.force,0.1)||!same(v.modulus,200))return
  const edge=same(v.width,10)&&same(v.depth,40)?1:same(v.width,40)&&same(v.depth,10)?0:undefined
  const position=station(v.position)
  if(edge===undefined||!Number.isFinite(position)||position<0||position>1)return
  return {edge,position,magnification:10,flip:0}
}
export function copyRail(v:Values,prior?:Values|null):CopiedRail|undefined{
  const values=cameraFrame(v)
  if(!values)return
  const baseline=cameraFrame(prior)??null
  return {values,t:1,view:'machine',baseline,baselineTitle:baseline?'Saved beam calculation':'',explode:0,azimuth:24}
}

/** Take the load position at the paused frame. The lab's final position
 * is a travel target and can be different while the carriage is moving. */
export function railReading(run:CopiedRail){
  return {position:run.values.position*run.t,width:run.values.edge?10:40,depth:run.values.edge?40:10}
}
export function applyReading(c:Case,d:ToolDraft,run:CopiedRail):ToolDraft{
  const index=c.examples.findIndex(x=>x.label==='Camera rail')
  if(c.id!=='simple-point'||index<0)throw new Error('Missing camera setup')
  const setup=starting(c,index)
  const frame=railReading(run)
  for(const [key,x] of Object.entries(frame))setup.values[key].text=String(x)
  return {...setup,display:d.display,baseline:d.baseline}
}
