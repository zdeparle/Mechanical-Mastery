import {href} from '../catalog'
import {workbookKey} from '../mark'
import type {ReviewPage} from './schema'
export type Range='all'|'midterm'|'second'|'marked'
export function selectRange(query:URLSearchParams):Range{
  const s=query.get('set')
  return s==='midterm'||s==='second'||s==='marked'?s:'all'
}
export function sheetPath(course:string,week='',range:Range='all'){
  return href(course,'review')+(range==='all'?'':'?set='+range)+(week?'#week-'+week:'')
}
export const sheetKey=(course:string,week:string,part:'note'|'mark')=>workbookKey(course,week,'sheet-'+part)
export function selectPages(pages:ReviewPage[],range:Range,marked:Set<string>){
  return pages.filter(({week})=>range==='midterm'?Number(week)<=7:range==='second'?Number(week)>7:range==='marked'?marked.has(week):true)
}
export function printedPages(pages:ReviewPage[],answers:boolean){
  const size=answers?2:3
  return Array.from({length:Math.ceil(pages.length/size)},(_,i)=>pages.slice(i*size,i*size+size))
}
