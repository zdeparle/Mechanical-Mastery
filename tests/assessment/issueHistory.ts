import assert from 'node:assert/strict'
import {papers} from '../../src/degree/papers'
import type {Publication} from '../../src/degree/paper'
import entries from './new-editions.json'
import clarifications from './limit-editions.json'
import decisionEntries from './decision-editions.json'

export type Revision={
  id:string,before:string,after:string,
  slots:{slot:number,fields:string[],old?:number,next?:number}[]
}
export const revisions:Revision[]=entries

export const limits:Revision[]=clarifications
export const decisions:Revision[]=decisionEntries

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
/** A paper may be corrected more than once. Follow each recorded edition
 * backwards from the public form so an orphaned or cyclic link fails. */
export function limitHistory(current:Publication){
  assert(current.current)
  const remaining=[...limits,...decisions].filter(r=>r.id===current.course+'/'+current.id)
  const history=[current]
  while(remaining.length){
    const head=history.at(-1)!
    const index=remaining.findIndex(r=>r.after===head.edition)
    assert(index>=0,'Missing predecessor for '+head.edition)
    const prior=previous(head,remaining.splice(index,1))
    assert(!history.includes(prior),'Repeated edition '+prior.edition)
    history.push(prior)
  }
  return history
}
export function beforeLimits(current:Publication){
  return limitHistory(current).at(-1)!
}
export function beforeRevision(current:Publication){
  return previous(beforeLimits(current),revisions)
}
