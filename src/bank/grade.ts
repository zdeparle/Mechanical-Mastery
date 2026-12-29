import type { Answer, Field, Grade, Item, Readout } from './types'
import { close, parseQuantity } from './units'
import { evaluate } from './simulations'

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

function entry(texts: string[], fields: Field[]): number[] | Grade {
  if (texts.length!==fields.length || texts.some(s=>!s.trim())) return invalid('Fill in each quantity before checking.')
  const values: number[] = []
  for (let i=0;i<fields.length;i++) {
    const {label,unit,min,max} = fields[i]
    const parsed = parseQuantity(texts[i],unit)
    if ('error' in parsed) return invalid((texts.length>1?label+' — ':'')+parsed.error,parsed.pattern)
    if ((unit==='bolts'||unit==='counts') && !Number.isSafeInteger(parsed.value)) {
      return invalid(unit==='bolts'
        ?'Use a whole number of bolts. Check whether that many can hold the required compression.'
        :'Use a whole number of encoder counts. Check the gear ratio and the fraction of one turn.',
      'outside-model')
    }
    if ((min!==undefined && parsed.value<min) || (max!==undefined && parsed.value>max)) {
      const range = min!==undefined && max!==undefined ? 'in ['+min+', '+max+']' : min!==undefined ? 'at least '+min : 'at most '+max
      return invalid(label+' must be '+range+(unit?' '+unit:'')+' for this setup. Check the sign and reference.', 'outside-model')
    }
    values.push(parsed.value)
  }
  return values
}
type Design = Extract<Item,{kind:'design'}>
function controlValues(item: Design, answer:string[]) {
  const values = entry(answer,item.controls.map(c=>({...c,abs:0,rel:0})))
  if (!Array.isArray(values)) return values
  for (let i=0;i<values.length;i++) {
    const c = item.controls[i]
    const increments = (values[i]-c.min)/c.step
    if (Math.abs(increments-Math.round(increments))>1e-7) return invalid('Set '+c.label+' in increments of '+c.step+' '+c.unit+'.','outside-model')
  }
  return values
}
/** Readouts only. No pass indicator is returned before an answer is submitted. */
export function simulate(item: Item, answer: Answer): Readout[] {
  if (item.kind!=='design' || !Array.isArray(answer) || answer.some(v=>typeof v!=='string')) return []
  const values=controlValues(item,answer)
  return Array.isArray(values) ? evaluate(item.simulator,item.params,values).meters : []
}
export function grade(item: Item, answer: Answer): Grade {
  if (answer == null || (Array.isArray(answer) ? answer.every(v=>typeof v==='string' && !v.trim()) : typeof answer==='string' && !answer.trim())) return unanswered()
  if (typeof answer!=='string' && (!Array.isArray(answer) || answer.some(v=>typeof v!=='string'))) return invalid('Response format is invalid.')
  const success = () => scored(1,item.solution)
  const wrongFormat = () => invalid('This response does not match the question format.')
  if (item.kind==='number') {
    if (typeof answer!=='string') return wrongFormat()
    const values=entry([answer],[item.field])
    if (!Array.isArray(values)) return values
    const x=values[0]
    if (item.values.some(y=>close(x,y,item.field))) return success()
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
    const values=controlValues(item,answer)
    if (!Array.isArray(values)) return values
    const result=evaluate(item.simulator,item.params,values)
    const firstMiss=result.checks.indexOf(false)
    if (firstMiss===-1) return success()
    const error=exact(item,values.map(String))
    return scored(result.checks.filter(Boolean).length/result.checks.length,error?.clue??result.clues[firstMiss],error?.pattern)
  }
  if (item.kind==='vector' || item.kind==='sketch') {
    const fields=item.kind==='vector'?item.fields:item.xs.map(()=>item.field)
    const values=entry(answer,fields)
    if (!Array.isArray(values)) return values
    const correct=values.map((x,i)=>close(x,item.values[i],fields[i]))
    if (correct.every(Boolean)) return success()
    const error=item.errors.find(e=>Array.isArray(e.answer) && values.every((x,i)=>close(x,Number(e.answer[i]),fields[i])))
    const i=correct.indexOf(false)
    const where=item.kind==='sketch' ? 'At '+item.xLabel+' = '+item.xs[i] : item.fields[i].label
    return scored(correct.filter(Boolean).length/values.length,error?.clue??where+' — '+item.hints[0],error?.pattern)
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
  const quantity=(text: string,unit: string) => text ? (Number.isFinite(Number(text.replace('−','-'))) && unit ? text+' '+unit:text) : '—'
  if (item.kind==='number') return quantity(String(answer),item.field.unit)
  const list=Array.isArray(answer)?answer:[answer]
  if ('choices' in item) {
    return list.map((id,i)=>{
      const label=item.choices.find(o=>o.id===id)?.label??'—'
      return item.kind==='match' ? item.left[i]+' → '+label : label
    }).join(item.kind==='order'?' → ':' · ')
  }
  if (item.kind==='sketch') return item.xs.map((x,i)=>x+' → '+quantity(list[i],item.field.unit)).join(' · ')
  return (item.kind==='vector'?item.fields:item.controls).map((f,i)=>f.label+' '+quantity(list[i],f.unit)).join(' · ')
}
