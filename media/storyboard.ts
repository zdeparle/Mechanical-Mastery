import type { Cue, Decision, FilmChapter } from './types'
import type { Rig } from '../src/rigs/types'
import type { Pen } from './art/pen'

/** Caption and narration can differ in spelling, e.g. "N·m" and "newton meters". */
export type Line = string | { text: string; spoken?: string; pause?: number; at?: number; speed?: number }
export type Values = Record<string, number>
export type View = 'machine' | 'diagram'
export type Cut =
  | { type: 'rail' }
  | { type: View; start?: number; end?: number; label?: string }
  | { type: 'trace'; plot: number; series?: number[]; area?: boolean }
  | { type: 'compare'; metric: string; a: string; b: string; view?: View }
  | { type: 'sweep'; control: string; metric: string; start?: number; end?: number }
  | { type: 'detail'; name: string }
export interface Shot {
  /** Relative to the onset of the indexed spoken line. Zero starts with the scene. */
  line: number
  cut: Cut
  set?: Values
  alternate?: Values
}
export interface Scene {
  title: string
  description: string
  lines: Line[]
  shots: Shot[]
  /** If absent, the edit follows the voice. Fixed times are reserved for the opener. */
  duration?: number
  lead?: number
  tail?: number
  speed?: number
  decision?: Omit<Decision, 'id' | 'time' | 'resume'> & { at?: number; resume?: number }
}
/** Each film's fixed numerical claims are audited against the live solver before drawing. */
export type Reference = { set:Values; expect:Values; tolerance?:number; t?:number }
export type Illustration = (c:Pen,progress:number,rig:Rig,values:Values)=>void
export interface Episode {
  sounds?:Array<{at:number; duration:number; effect:'motor'|'chatter'; frequency?:number; damping?:number}>
  illustrations?:Record<string,Illustration>
  checks?:Reference[]
  id: string
  title: string
  scenes: Scene[]
  /** Relative position within a scene for the chapter card artwork. */
  poster: [scene: number, fraction: number]
}
export interface TimedScene extends FilmChapter {
  end: number
  cues: Cue[]
}
export interface Timeline {
  duration: number
  cues: Cue[]
  scenes: TimedScene[]
}
export function say(text: string, spoken: string, speed?: number): Line {
  return { text, spoken, speed }
}

/** Camera directions. `line` is zero-based within its scene and follows the spoken edit. */
export const machine=(line:number,set:Values={},start=0,end=1,label?:string):Shot=>({line,cut:{type:'machine',start,end,label},set})
export const diagram=(line:number,set:Values={},start=0,end=1,label?:string):Shot=>({line,cut:{type:'diagram',start,end,label},set})
export const detail=(line:number,name:string,set:Values={}):Shot=>({line,cut:{type:'detail',name},set})
export const trace=(line:number,plot:number,set:Values={},area=false,series?:number[]):Shot=>({line,cut:{type:'trace',plot,area,series},set})
export const pair=(line:number,metric:string,a:string,set:Values,b:string,alternate:Values,view:View='machine'):Shot=>({line,cut:{type:'compare',metric,a,b,view},set,alternate})
export const sweep=(line:number,control:string,metric:string,start:number,end:number,set:Values={}):Shot=>({line,cut:{type:'sweep',control,metric,start,end},set})
export const ask=(kind:Decision['kind'], prompt:string, preset:Values,camera:View='machine'):NonNullable<Scene['decision']>=>({kind,prompt,preset,camera})

/** The model's time coordinate is not the movie clock. Keep it on every handoff. */
export function fractionAtCut(scene:Scene){
  const cut=scene.shots.at(-1)?.cut
  return scene.decision?.fraction??(cut?.type==='machine'||cut?.type==='diagram'?cut.end??1:1)
}
