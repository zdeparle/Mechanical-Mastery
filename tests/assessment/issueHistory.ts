import assert from 'node:assert/strict'
import {papers} from '../../src/degree/papers'
import type {Publication} from '../../src/degree/paper'
import entries from './new-editions.json'
import clarifications from './limit-editions.json'

export type Revision={
  id:string,before:string,after:string,
  slots:{slot:number,fields:string[],old?:number,next?:number}[]
}
export const revisions:Revision[]=entries

export const limits:Revision[]=clarifications

/** Step back through one issue at a time. Check both ends of each link.
 * Historical comparisons keep their exact baseline after another release. */
function previous(current:Publication,changes:Revision[]){
  const row=changes.find(r=>r.id===current.course+'/'+current.id)
  if(!row)return current
  assert.equal(current.edition,row.after,row.id)
  const earlier=papers.find(p=>p.course===current.course&&p.id===current.id&&p.edition===row.before)
  assert(earlier&&!earlier.current,row.id)
  return earlier
}
export function beforeLimits(current:Publication){
  assert(current.current)
  return previous(current,limits)
}
export function beforeRevision(current:Publication){
  return previous(beforeLimits(current),revisions)
}
