import assert from 'node:assert/strict'
import type {Exercise} from '../../src/degree/types'

/** An independent numerical solve can straddle an exact drawing limit by
 * several floating-point steps. Recover the integral nanometer from that
 * solve only. The learner's input is always graded as originally typed. */
export function physicalReference(q:Extract<Exercise,{kind:'number'}>,value:number){
  if(q.context!=='length limit')return value
  const scale=q.unit==='μm'?1000:q.unit==='cm'?1e7:q.unit==='m'?1e9:1e6
  const nm=Math.round(value*scale)
  assert(Number.isSafeInteger(nm)&&Math.abs(value*scale-nm)<1e-5,q.prompt)
  assert.equal(nm/scale,q.value,q.prompt)
  return nm/scale
}
