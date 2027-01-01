import type {Attempt} from '../../core/study'
import {skillFor} from '../catalog'
import {setupRule} from './setups'
import type {Guide,Probe} from './author'

export type {Guide,Probe,Trial,Foundation} from './author'
export {trialReading} from './author'

// Literal specifiers keep the twelve manuscripts out of the initial route.
const chapters:Record<string,()=>Promise<{default:Guide[]}>>={
  '01':()=>import('./chapters/01'),
  '02':()=>import('./chapters/02'),
  '03':()=>import('./chapters/03'),
  '04':()=>import('./chapters/04'),
  '05':()=>import('./chapters/05'),
  '06':()=>import('./chapters/06'),
  '07':()=>import('./chapters/07'),
  '08':()=>import('./chapters/08'),
  '09':()=>import('./chapters/09'),
  '10':()=>import('./chapters/10'),
  '11':()=>import('./chapters/11'),
  '12':()=>import('./chapters/12'),
}

/** The selector cannot consult the graded answer, solution, error clue, test
 * prompt or answer key. The broad topic can use the item family when no signal fits. */
export type Signal={
  item:Pick<Attempt['item'],'skill'>&Partial<Pick<Attempt['item'],'slot'|'setup'|'revision'>>
  grade:Pick<Attempt['grade'],'status'|'correct'|'pattern'>
}
export const eligible=({grade}:Signal)=>!grade.correct&&(grade.status==='incorrect'||grade.status==='partial')
export async function guideFor(skill:string):Promise<Guide|null>{
  if(!skillFor(skill))return null
  const chapter=chapters[skill.slice(0,2)]
  if(!chapter)return null
  const {default:book}=await chapter()
  return book.find(page=>page.skill===skill)??null
}
export async function probeFor(attempt:Signal):Promise<Probe|null>{
  if(!eligible(attempt))return null
  const page=await guideFor(attempt.item.skill)
  if(!page)return null
  const signal=attempt.grade.pattern
  const rule=setupRule(attempt.item)
  const target=signal&&!rule?.signals?.includes(signal)&&page.probes.find(p=>p.patterns.includes(signal))
  if(target)return target
  const topic=rule?.topic??(attempt.item.slot&&page.topics[attempt.item.slot])
  return page.probes.find(p=>p.topic===topic)??page.probes[0]??null
}
export type ProbeState={probe:string,choice:''|'a'|'b'|'?',checked:boolean}
export const emptyProbe=(p:Probe):ProbeState=>({probe:p.id,choice:'',checked:false})
export function resumeProbe(p:Probe,stored:ProbeState):ProbeState{
  if(stored?.probe===p.id&&['','a','b','?'].includes(stored.choice)&&typeof stored.checked==='boolean'&&(!stored.checked||stored.choice))return stored
  return emptyProbe(p)
}
/** Use a stable order for this attempt. A refresh never swaps a selected response. */
export function alternatives(id:string,p:Probe){
  const order=Array.from(id+p.id).reduce((total,c)=>total+c.charCodeAt(0),0)
  const a={value:'a' as const,label:p.right},b={value:'b' as const,label:p.other}
  return [...(order%2?[a,b]:[b,a]),{value:'?' as const,label:'I’m not sure yet'}]
}
