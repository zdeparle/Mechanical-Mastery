import {href} from '../catalog'
import {workbookKey} from '../mark'
import type {Investigation,InvestigationEntry} from './types'
import {investigations} from '../investigations'

export const investigationFor=(course:string,week:string)=>investigations.find(r=>r.course===course&&r.week===week)
export const labUrl=(row:Pick<InvestigationEntry,'course'|'week'>)=>href(row.course,'lab-'+row.week)
type Slot='report'|'prediction'|'opened'|'review'|'guided'|'analysis'|`q${number}`
export const labKey=(row:InvestigationEntry,slot:Slot)=>workbookKey(row.course,row.week,'lab-'+row.edition+'-'+slot)
export type ObservationTable=Investigation['record']
export type Selection={x:number,y:number,mask:string}
export const clearSelection=(r:ObservationTable):Selection=>({x:0,y:1,mask:'0'.repeat(r.rows.length)})
export function readSelection(r:ObservationTable,choice:Selection){
  if(choice.mask.length!==r.rows.length||choice.x===choice.y||choice.x>=r.columns.length||choice.y>=r.columns.length)
    return clearSelection(r)
  return choice
}
export function toggleRow(sel:Selection,i:number):Selection{
  if(!Number.isInteger(i)||i<0||i>=sel.mask.length)return sel
  return {...sel,mask:sel.mask.slice(0,i)+(sel.mask[i]==='1'?'0':'1')+sel.mask.slice(i+1)}
}
export function csv(r:ObservationTable){
  // Only fixed, reviewed headings and finite numbers enter the file.
  // A learner's prediction, written report and grading never do.
  const header=r.columns.map(s=>{
    if(/^[=+@-]|[\r\n\t]/.test(s.trim())||!s.trim())throw Error('Invalid heading')
    return '"'+s.replaceAll('"','""')+'"'
  }).join(',')
  const rows=r.rows.map(v=>{
    if(v.length!==r.columns.length||!v.every(Number.isFinite))throw Error('Invalid observation')
    return v.map(String).join(',')
  })
  return [header,...rows,''].join('\r\n')
}
