import assert from 'node:assert/strict'
import {papers} from '../../src/degree/papers'
import type {Publication} from '../../src/degree/paper'
import entries from './new-editions.json'

export type Revision={
  id:string,before:string,after:string,
  slots:{slot:number,fields:string[],old?:number,next?:number}[]
}
export const revisions:Revision[]=entries

/** Keep the two earlier editorial passes independently testable. Changing
 * a later paper cannot change the baseline in a historical comparison. */
export function beforeRevision(current:Publication){
  assert(current.current)
  const row=revisions.find(r=>r.id===current.course+'/'+current.id)
  if(!row)return current
  assert.equal(current.edition,row.after,row.id)
  const earlier=papers.find(p=>p.course===current.course&&p.id===current.id&&p.edition===row.before)
  assert(earlier&&!earlier.current,row.id)
  return earlier
}
