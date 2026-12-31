import {loadRig} from '../rigs'
import {bridgeFor,type Bridge} from './bridges'
import {platesFor} from './plates'
import type {Plates} from './plates/pen'
import type {Rig} from '../rigs/types'
import {courseVersion,skillFor} from './catalog'
import type {Guides,Guide} from './teaching'
import {slots} from '../bank/types'
import {reviewDays} from '../core/study'

const guides:Record<string,()=>Promise<{default:Guides}>>={
  '01':()=>import('./guides/01'),
  '02':()=>import('./guides/02'),
  '03':()=>import('./guides/03'),
  '04':()=>import('./guides/04'),
  '05':()=>import('./guides/05'),
  '06':()=>import('./guides/06'),
  '07':()=>import('./guides/07'),
  '08':()=>import('./guides/08'),
  '09':()=>import('./guides/09'),
  '10':()=>import('./guides/10'),
  '11':()=>import('./guides/11'),
  '12':()=>import('./guides/12'),
}
export async function guideFor(id:string){
  const read=guides[id.slice(0,2)]
  return read?(await read()).default.find(s=>s.id===id):undefined
}
export async function getLesson(id:string,withCase=true,withPlates=withCase){
  const skill=skillFor(id)
  if(!skill)throw RangeError('No such lesson')
  const [rig,guide,comparison,plates]=await Promise.all([
    loadRig(id),guideFor(id),withCase?bridgeFor(id):undefined,withPlates?platesFor(id):undefined
  ])
  return recordFor(rig,guide,comparison,plates)
}
export function recordFor(rig:Rig,guide?:Guide,comparison?:Bridge,plates?:Plates){
  const skill=skillFor(rig.id)!
  return {...skill,version:courseVersion,guide,rig,comparison,plates,approval:'working edition' as const,
    objective:guide?.objective??rig.instruction,instructions:guide?.investigate??rig.instruction,
    families:slots.map(slot=>rig.id+'-'+slot),reviewDays,
    media:{edition:'/films/'+rig.id+'.json',companion:'/films/'+rig.id+'.read.json'},
    sources:rig.sources,alt:rig.solve(rig.defaults).description,
    decision:rig.question,model:rig.formula,assumptions:rig.assumptions,
    labStates:[rig.defaults,...rig.presets.map(p=>p.values)]}
}
export type LessonRecord=ReturnType<typeof recordFor>
