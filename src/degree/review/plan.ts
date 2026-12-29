import {versions} from './versions'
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
const noteKey=(course:string,week:string,version='')=>workbookKey(course,week,'sheet-note'+(version?'-'+version:''))
export function sheetKey(course:string,week:string,part:'note'|'mark'){
  return part==='mark'?workbookKey(course,week,'sheet-mark'):noteKey(course,week,versions[course+'/'+week]?.active)
}
export function earlierSheetKeys(course:string,week:string){
  return (versions[course+'/'+week]?.past??[]).map(id=>noteKey(course,week,id))
}
export function selectPages(pages:ReviewPage[],range:Range,marked:Set<string>){
  return pages.filter(({week})=>range==='midterm'?Number(week)<=7:range==='second'?Number(week)>7:range==='marked'?marked.has(week):true)
}
export function printedPages(pages:ReviewPage[],answers:boolean){
  const size=answers?2:3
  return Array.from({length:Math.ceil(pages.length/size)},(_,i)=>pages.slice(i*size,i*size+size))
}
