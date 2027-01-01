import {setupId} from '../bank/scenario'
import type {Field,Item} from '../bank/types'

// A different set of givens can still accept the very same answer. Keep
// this comparison inside one authored setup, with its own response
// format, quantities and units. Equal numbers on unrelated tasks say nothing
// about prior exposure. The key stays in memory and never enters a URL or save.
const reading=(field:Field,value:number)=>[field.label,field.unit,Number(value.toPrecision(12))]
export function responseKey(item:Item):string|undefined {
  // The solution on a submitted exam or diagnostic can also carry over.
  // Earlier compact snapshots lack enough information to compare answers.
  if(!item.stem)return
  const key=(value:unknown)=>JSON.stringify([setupId(item),item.kind,item.application,value])
  switch(item.kind) {
    case 'number':
      // Keep all roots, including the second angle of the wrench. Rounding
      // here only removes floating-point noise. Two distinct calculations
      // can both lie within grading tolerance without being the same result.
      return key(item.values.map(x=>reading(item.field,x)).sort())
    case 'vector':
      return key(item.fields.map((f,i)=>reading(f,item.values[i])))
    case 'sketch':
      return key([item.xLabel,item.xs,item.values.map(x=>reading(item.field,x))])
    case 'design':
      // The cooling exercise asks for a unique minimum whole setting.
      // Changing the load or label alone need not change that answer.
      if(item.simulator==='film'&&item.controls.length===1&&Array.isArray(item.key)&&item.key.length===1)
        return key([item.simulator,item.controls[0].unit,Number(item.key[0])])
      // Different constraint sets with overlapping feasible ranges still
      // require a new design decision. Exact repeats use scenarioId.
      return
    default: {
      const ids=Array.isArray(item.key)?item.key:[item.key]
      const labels=ids.map(id=>item.choices.find(c=>c.id===id)?.label)
      if(!labels.length||labels.some(label=>!label))return
      // Option IDs and the order of selecting arrows are incidental. An
      // ordering or a row assignment, however, is part of the response.
      if(item.kind==='match')return key(item.left.map((left,i)=>[left,labels[i]]).sort())
      return key(item.kind==='multi'||item.kind==='fbd'?labels.sort():labels)
    }
  }
}

export function sameResponse(a:Item,b:Item) {
  if(a.id!==b.id||a.kind!==b.kind)return false
  const key=responseKey(a)
  return key!==undefined&&key===responseKey(b)
}
