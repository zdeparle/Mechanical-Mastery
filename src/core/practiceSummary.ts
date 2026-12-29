import {questionId,type Sheet} from './sheets'
import type {Book} from './study'

/** A sheet may revisit several decisions. Link to an outstanding repair
 * only when this particular version of a question caused it. */
export function followUps(s:Sheet,book:Book){
  const repairs=new Set<string>()
  const postponed=new Map<string,{skill:string,day:number,due:boolean}>()
  const skills=new Set<string>()
  for(const [i,q] of s.questions.entries()){
    const skill=q.item.skill
    skills.add(skill)
    const e=book[skill],key=questionId(s,i)
    if(e.repair?.question===key)repairs.add(skill)
    if(e.checkAgain?.question===key&&e.dueDay!==undefined){
      postponed.set(skill,{skill,day:e.dueDay,due:e.due})
    }
  }
  return {repairs:[...repairs],postponed:[...postponed.values()],multiple:skills.size>1}
}
