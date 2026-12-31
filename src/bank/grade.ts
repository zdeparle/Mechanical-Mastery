import type { Answer, Control, Field, Grade, Item, Readout } from './types'
import { close, quantityParts, unitDetails } from './units'
import { evaluate } from './simulations'
import { boundaryText, readQuantity, valueText } from './readings'
import { drawingLimit, specifiedLimit, wholeCount } from '../degree/discrete'

function scored(score: number, feedback: string, pattern?: string): Grade {
  return {status:score===1?'correct':score>0?'partial':'incorrect',score,correct:score===1,feedback,pattern}
}
function invalid(feedback: string, pattern?: string): Grade {
  return {status:'invalid',score:0,correct:false,feedback,pattern}
}
function unanswered(): Grade {
  return {status:'unanswered',score:0,correct:false,feedback:'No response recorded.'}
}

function exact(item: Item, answer: Answer) {
  return item.errors.find(e=>Array.isArray(answer)
    ? Array.isArray(e.answer) && e.answer.length===answer.length && e.answer.every((id,i)=>id===answer[i])
    : e.answer===answer)
}

function inputs(item: Item): (Field|Control)[] {
  switch (item.kind) {
    case 'number': return [item.field]
    case 'vector': return item.fields
    case 'sketch': return item.xs.map(()=>item.field)
    case 'design': return item.controls
    default: return []
  }
}

// The nearest tick is only a candidate. Check the unrounded entry against
// that tick, then use one value for the slider, readings and feasibility.
function controlMark(c: Control, text: string, value: number, grid:Item['grid']): number | undefined {
  const index=Math.round((value-c.min)/c.step)
  if (!Number.isSafeInteger(index)) return
  const mark=c.min+index*c.step
  if(grid==='whole-v1')return Number.isSafeInteger(mark)&&exactSetting(text,mark,c.unit)?mark:undefined
  // Existing snapshots compared the converted floating-point number.
  if (value===mark) return mark
  const roundoff=32*Number.EPSILON*Math.max(Math.abs(value),Math.abs(mark),c.step)
  if (Math.abs(mark-value)>Math.min(roundoff,c.step*1e-7)) return
  if (Number.isSafeInteger(c.min) && Number.isSafeInteger(c.step)) {
    const entry=quantityParts(text)
    if ('error' in entry || !entry.suffix || unitDetails(entry.suffix)?.scale===unitDetails(c.unit)?.scale) return
  }
  return mark
}

function readField(item: Item, i: number, field: Field|Control, text: string, several: boolean): number | Grade {
  const {label,unit,min,max} = field
  const parsed = readQuantity(item,i,text,unit)
  if ('error' in parsed) return invalid((several?label+' — ':'')+parsed.error,parsed.pattern)
  if ((unit==='bolts'||unit==='counts') && (!Number.isSafeInteger(parsed.value)
      || item.grid==='whole-v1'&&!wholeCount(text))) {
    return invalid(unit==='bolts'
      ?'Use a whole number of bolts. Check whether that many can hold the required compression.'
      :'Use a whole number of encoder counts. Check the gear ratio and the fraction of one turn.',
    'outside-model')
  }
  const mark='step' in field ? controlMark(field,text,parsed.value,item.grid) : parsed.value
  const value=mark??parsed.value
  if ((min!==undefined && value<min) || (max!==undefined && value>max)) {
    const range = min!==undefined && max!==undefined ? 'in ['+min+', '+max+']' : min!==undefined ? 'at least '+min : 'at most '+max
    return invalid(label+' must be '+range+(unit?' '+unit:'')+' for this setup. Check the sign and reference.', 'outside-model')
  }
  if ('step' in field && mark===undefined) {
    return invalid('Set '+label+' in increments of '+field.step+' '+unit+'.','outside-model')
  }
  return value
}

/** Canonical slider position without looking at the solution or running the model. */
export function selectedSetting(item:Extract<Item,{kind:'design'}>,i:number,text:string) {
  const value=readField(item,i,item.controls[i],text,item.controls.length>1)
  return typeof value==='number'?value:undefined
}

/** Zero-based fields that need attention before hand-in. Read only the
 * required inputs. A sealed paper must never consult a key or run a design. */
export function inspectFields(item: Item, answer: Answer): number[] {
  const fields=inputs(item)
  const list=item.kind==='number' ? (typeof answer==='string'?[answer]:[]) : (Array.isArray(answer)?answer:[])
  const issues:number[]=[]
  for (const [i,field] of fields.entries()) {
    const text=list[i]
    if (list.length>fields.length || typeof text!=='string' || !text.trim()
      || typeof readField(item,i,field,text,fields.length>1)!=='number') issues.push(i)
  }
  return issues
}

function entry(item: Item, texts: string[]): number[] | Grade {
  const fields=inputs(item)
  if (texts.length!==fields.length || texts.some(s=>!s.trim())) return invalid('Fill in each quantity before checking.')
  const values: number[] = []
  for (const [i,field] of fields.entries()) {
    const value=readField(item,i,field,texts[i],fields.length>1)
    if (typeof value!=='number') return value
    values.push(value)
  }
  return values
}

// Parse validity and physical bounds have already been checked in entry.
// Compare the actual decimal (including a converted unit), not its binary
// approximation. Only a repeating unit conversion gets rounding room.
function exactSetting(value:string,target:number,unit:string) {
  if(!Number.isFinite(target))return false
  try {
    return unitDetails(unit)?.dimension==='length'
      ?drawingLimit(value,target,unit):specifiedLimit(value,target,unit)
  } catch(error) {
    // A malformed imported snapshot must not turn an unsupported dimension
    // into a pass, or stop the other questions from being graded.
    if(error instanceof RangeError)return false
    throw error
  }
}
function atBoundary(item:Item,index:number,field:Field,text:string,key:string) {
  return exactSetting(boundaryText(item,index,text),Number(key),field.unit)
}
const nearBoundary='Keep all digits through the calculation. Use the exact result in the requested unit. For a repeating unit conversion, keep at least 12 significant digits.'

/** Readouts only. No pass indicator is returned before an answer is submitted. */
export function simulate(item: Item, answer: Answer): Readout[] {
  if (item.kind!=='design' || !Array.isArray(answer) || answer.some(v=>typeof v!=='string')) return []
  const values=entry(item,answer)
  return Array.isArray(values) ? evaluate(item.simulator,item.params,values).meters : []
}
export function grade(item: Item, answer: Answer): Grade {
  if (answer == null || (Array.isArray(answer) ? answer.every(v=>typeof v==='string' && !v.trim()) : typeof answer==='string' && !answer.trim())) return unanswered()
  if (typeof answer!=='string' && (!Array.isArray(answer) || answer.some(v=>typeof v!=='string'))) return invalid('Response format is invalid.')
  const success = () => scored(1,item.solution)
  const wrongFormat = () => invalid('This response does not match the question format.')
  if (item.kind==='number') {
    if (typeof answer!=='string') return wrongFormat()
    const values=entry(item,[answer])
    if (!Array.isArray(values)) return values
    const x=values[0]
    const near=item.values.some(y=>close(x,y,item.field))
    if (item.field.boundary==='exact-v1') {
      if(atBoundary(item,0,item.field,answer,String(item.key)))return success()
      if(near)return scored(0,nearBoundary)
    } else if(near)return success()
    const error=item.errors.find(e=>close(x,Number(e.answer),item.field))
    if (error) return scored(0,error.clue,error.pattern)
    if (item.values.some(y=>close(-x,y,item.field))) return scored(0,'The magnitude fits. Check the sign against the positive direction or transfer specified in this problem.', 'sign')
    if ([1e3,1e-3,1e6,1e-6,1e2,1e-2].some(k=>item.values.some(y=>y!==0 && close(k*x,y,item.field)))) {
      return scored(0,'The result differs by a power of ten. Carry the units through the calculation, including any powers.', 'scale')
    }
    return scored(0,item.hints[0])
  }
  if (item.kind==='single') {
    if (typeof answer!=='string' || !item.choices.some(o=>o.id===answer)) return wrongFormat()
    if (answer===item.key) return success()
    const error=exact(item,answer)
    return scored(0,error?.clue??item.hints[0],error?.pattern)
  }
  if (!Array.isArray(answer)) return wrongFormat()
  const key = item.key as string[]
  if (item.kind==='design') {
    const values=entry(item,answer)
    if (!Array.isArray(values)) return values
    const result=evaluate(item.simulator,item.params,values)
    const firstMiss=result.checks.indexOf(false)
    if (firstMiss===-1) return success()
    const error=exact(item,values.map(String))
    return scored(result.checks.filter(Boolean).length/result.checks.length,error?.clue??result.clues[firstMiss],error?.pattern)
  }
  if (item.kind==='vector' || item.kind==='sketch') {
    const fields=item.kind==='vector'?item.fields:item.xs.map(()=>item.field)
    const values=entry(item,answer)
    if (!Array.isArray(values)) return values
    const correct=values.map((x,i)=>fields[i].boundary==='exact-v1'
      ?atBoundary(item,i,fields[i],answer[i],key[i]):close(x,item.values[i],fields[i]))
    if (correct.every(Boolean)) return success()
    const error=item.errors.find(e=>Array.isArray(e.answer) && values.every((x,i)=>close(x,Number(e.answer[i]),fields[i])))
    const i=correct.indexOf(false)
    const where=item.kind==='sketch' ? 'At '+item.xLabel+' = '+item.xs[i] : item.fields[i].label
    const near=fields[i].boundary==='exact-v1'&&close(values[i],item.values[i],fields[i])
    return scored(correct.filter(Boolean).length/values.length,error?.clue??where+' — '+(near?nearBoundary:item.hints[0]),error?.pattern)
  }
  if (answer.some(s=>!item.choices.some(o=>o.id===s)) || new Set(answer).size!==answer.length) return invalid('Choose distinct entries from the list.')
  if (item.kind==='multi' || item.kind==='fbd') {
    const extra=answer.filter(s=>!key.includes(s))
    const hits=answer.length-extra.length
    if (!extra.length && hits===key.length) return success()
    const score = Math.max(0,hits/key.length-extra.length/(item.choices.length-key.length))
    if(!extra.length&&item.kind==='fbd'&&item.omissions) {
      // The learner has placed only real actions. Ask about one missing
      // interaction without inferring a misconception from the omission.
      const missing=key.find(id=>!answer.includes(id))
      if(missing&&item.omissions[missing])return scored(score,item.omissions[missing])
    }
    const error=extra.length?exact(item,[extra[0]]):undefined
    return scored(score,error?.clue??'One or more choices are missing. '+item.hints[0],error?.pattern)
  }
  if (answer.length!==key.length) return invalid('Place every entry once before checking.')
  const score=key.filter((id,i)=>id===answer[i]).length/key.length
  const error=exact(item,answer)
  return score===1 ? success() : scored(score,error?.clue??item.hints[0],error?.pattern)
}

export function answerText(item: Item, answer: Answer): string {
  if (!answer || (Array.isArray(answer) && !answer.some(Boolean))) return 'Unanswered'
  const quantity=(text: string,unit: string,i=0) => text ? (Number.isFinite(Number(valueText(item,i,text).replace('−','-'))) && unit ? text+' '+unit:text) : '—'
  if (item.kind==='number') return quantity(String(answer),item.field.unit)
  const list=Array.isArray(answer)?answer:[answer]
  if ('choices' in item) {
    return list.map((id,i)=>{
      const label=item.choices.find(o=>o.id===id)?.label??'—'
      return item.kind==='match' ? item.left[i]+' → '+label : label
    }).join(item.kind==='order'?' → ':' · ')
  }
  if (item.kind==='sketch') return item.xs.map((x,i)=>x+' → '+quantity(list[i],item.field.unit,i)).join(' · ')
  return (item.kind==='vector'?item.fields:item.controls).map((f,i)=>f.label+' '+quantity(list[i],f.unit,i)).join(' · ')
}
