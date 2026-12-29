import type {Vault} from '../../core/vault'
import {workbookKey} from '../mark'
import {tutorials} from '../tutorials'
import type {Tutorial} from './schema'

export type LessonPart={week:string,edition:string,example:number}
export type GuidedItem=LessonPart&{course:string}
export type Library={course:string,items:LessonPart[],read:()=>Promise<Tutorial[]>}
export type Response={choice:number|null}
export type Phase='start'|'pause'
export const stopKey=(item:GuidedItem,phase:Phase,kind:'draft'|'response')=>
  workbookKey(item.course,item.week,'example-'+item.edition+'-'+phase+'-'+kind)
export const exampleId=(i:number)=>'guide-'+i
export const byLesson=new Map(tutorials.flatMap(group=>group.items.map(item=>[
  group.course+'/'+item.week,{...item,course:group.course}
] as const)))
export function guidedAt(course:string,week:string){
  return byLesson.get(`${course}/${week}`)
}

/** An answer to the second question may arrive from the server first.
 * Don't unlock the initial solution or count it until the first arrives. */
export function exampleProgress(db:Pick<Vault,'entry'>,item:GuidedItem){
  const seen:{phase:Phase,at:number,answered:boolean,skipped:boolean}[]=[]
  for(const phase of ['start','pause'] as const){
    const reply=db.entry<Response>(stopKey(item,phase,'response'))
    const draft=db.entry<number>(stopKey(item,phase,'draft'))
    if(reply?.value)seen.push({phase,at:reply.at,answered:reply.value.choice!==null,skipped:reply.value.choice===null})
    else{
      if(draft?.value!=null)seen.push({phase,at:draft.at,answered:false,skipped:false})
      break
    }
  }
  return {tried:seen.filter(r=>r.answered).length,skipped:seen.filter(r=>r.skipped).length,
    pending:seen.some(r=>!r.answered&&!r.skipped),at:Math.max(-1,...seen.map(r=>r.at))}
}
