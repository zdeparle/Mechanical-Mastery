import {href} from '../catalog'
import {workbookKey} from '../mark'
import type {Investigation,InvestigationEntry} from './types'
import {investigations} from '../investigations'

export const investigationFor=(course:string,week:string)=>investigations.find(r=>r.course===course&&r.week===week)
export const labUrl=(row:Pick<InvestigationEntry,'course'|'week'>)=>href(row.course,'lab-'+row.week)
type Slot=`forecast${1|2}`|`release${1|2}`|'staged'|'report'|'prediction'|'opened'|'review'|'guided'|'analysis'|`q${number}`
export function labKey(row:InvestigationEntry,slot:Slot){
  const edition=slot.startsWith('q')?row.taskEditions?.[Number(slot.slice(1))]??row.edition:row.edition
  return workbookKey(row.course,row.week,'lab-'+edition+'-'+slot)
}
export type ObservationTable=Investigation['record']
// A null cell is absent from the visible trial. It never means a reading of zero.
export type VisibleTable=Omit<ObservationTable,'rows'>&{rows:(number|null)[][]}
export type Selection={x:number,y:number,mask:string}
export const clearSelection=(r:VisibleTable):Selection=>({x:0,y:1,mask:'0'.repeat(r.rows.length)})
export function readSelection(r:VisibleTable,choice:Selection){
  if(choice.mask.length!==r.rows.length||!/^[01]+$/.test(choice.mask)||choice.x===choice.y||
    ![choice.x,choice.y].every(v=>Number.isInteger(v)&&v>=0&&v<r.columns.length))
    return clearSelection(r)
  const mask=r.rows.map((v,i)=>canUse(v,choice)?choice.mask[i]:'0').join('')
  return mask===choice.mask?choice:{...choice,mask}
}
export function canUse(values:(number|null)[],{x,y}:Selection){
  return Number.isFinite(values[x])&&Number.isFinite(values[y])
}
export function toggleRow(sel:Selection,i:number):Selection{
  if(!Number.isInteger(i)||i<0||i>=sel.mask.length)return sel
  return {...sel,mask:sel.mask.slice(0,i)+(sel.mask[i]==='1'?'0':'1')+sel.mask.slice(i+1)}
}
export function csv(r:VisibleTable){
  // Only fixed, reviewed headings and finite numbers enter the file.
  // A learner's prediction, written report and grading never do.
  const header=r.columns.map(s=>{
    if(/^[=+@-]|[\r\n\t]/.test(s.trim())||!s.trim())throw Error('Invalid heading')
    return '"'+s.replaceAll('"','""')+'"'
  }).join(',')
  const rows=r.rows.map(v=>{
    if(v.length!==r.columns.length||!v.every(n=>n===null||Number.isFinite(n)))throw Error('Invalid observation')
    return v.map(n=>n===null?'':String(n)).join(',')
  })
  return [header,...rows,''].join('\r\n')
}
