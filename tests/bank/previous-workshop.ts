import {strict as assert} from 'node:assert'
import type {Form,Item} from '../../src/bank'
import type {decisionFor} from '../../src/recovery/decisions'
import issued from './previous-workshop.json' with {type:'json'}

// Frozen first deliveries of every earlier statement under review. These
// belong to the test archive only. A live exam always uses the actual saved
// item, including the displayed choice order and the original grading rules.
export const previousWorkshop=issued as unknown as Array<{
  q:Item,label:string,roles:ReturnType<typeof decisionFor>[]
}>

export function earlierItem(id:string,form:Form='A',seed=0){
  const row=previousWorkshop.find(({q})=>q.id===id&&q.form===form&&q.seed===seed)
  assert.ok(row,id+' '+form+' '+seed)
  return row.q
}

// The cart had three physical runs and twenty shuffled deliveries per
// paper. Each group below records the displayed option numbers for the
// key, sign, initial-condition and net-force choices respectively.
const order={
  A:'4132 2314 2413 2143 2143 1432 1324 4123 4231 2134 2413 2341 2143 1432 1324 4312 2431 2143 4231 3214',
  B:'1432 4321 4213 1423 3214 2143 2341 3124 3421 4321 4231 1432 3214 3142 2341 2143 4321 3412 2431 4123',
}

export function earlierDelivery(id:'01-04-test1'|'03-04-test2'|'11-02-test2',form:Form,seed:number):Item {
  const original=earlierItem(id,form,seed%(id==='01-04-test1'?4:3))
  if(id!=='03-04-test2')return {...original,seed}
  assert.ok(original.kind==='single')
  const slots=Array.from(order[form].split(' ')[seed],x=>'opt-'+x)
  const labels=[original.key,...original.errors.map(r=>r.answer)].map(answer=>original.choices.find(c=>c.id===answer)!.label)
  const choices=original.choices.map(({id})=>({id,label:labels[slots.indexOf(id)]}))
  const errors=original.errors.map((r,i)=>({...r,answer:slots[i+1]}))
  return {...original,seed,key:slots[0],choices,errors}
}
