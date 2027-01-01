import type {Vault} from '../../core/vault'
import type {Activity,FieldRow,Summary} from './analysis'
import {labels,amount} from './labels'
import {parseReading} from './analysis'
import {review} from './review'
import {key,sources,type Letter} from './progress'

type Book=Pick<Vault,'entry'>
export type Cells=string[][]
export type Receipt={prediction:string,cells:Cells}
export const runRule='Use the printed slider increments. Pause playback and move Run position to 100% before copying each reading.'
export const target=(a:Activity)=>labels(a).target+(a.analysis==='gain'?' ≥ ':' ≤ ')+a.limit+' '+amount(a.limit,a.unit)
export const numberText=(x:number)=>String(Number(x.toPrecision(12))).replace(/^-/,'−')
export const measure=(a:Activity,c:Summary)=>c.result.map(numberText).join(' to ')+' '+amount(c.result.at(-1)!,a.unit)
export const emptyCells=(a:Activity)=>Array.from({length:a.size},()=>a.columns.map(c=>c.min===c.max?String(c.min):''))
export const same=(a:Cells,b:Cells)=>a.length===b.length&&a.every((r,i)=>r.length===b[i]?.length&&r.every((s,j)=>s===b[i][j]))
export const parts=['a','b'] as const
export type Issue={row:number,column:number,message:string}
type ReadingResult=({issue:undefined}&ReturnType<typeof review>)|{issue:Issue,calculation?:never,notes?:never}
export function inspect(a:Activity,cells:Cells):ReadingResult{
  let row=0,column=0
  try{
    const values=Array.from({length:a.size},(_,i)=>a.columns.map((c,j)=>{
      row=i
      column=j
      return parseReading(c,cells[i]?.[j]??'',i)
    }))
    return {...review(a,values),issue:undefined}
  }catch(e){
    if(!(e instanceof RangeError))throw e
    const place='Row '+(row+1)+', '+a.columns[column].name
    return {issue:{row,column,message:e.message.startsWith('Row ')?e.message:place+'. '+e.message}}
  }
}

export function readSet(db:Book,r:FieldRow,a:Activity,part:Letter){
  const first=db.entry<Receipt>(key(r,`${part}-first`))?.value
  const last=db.entry<Receipt>(key(r,`${part}-last`))?.value??first
  const saved=db.entry<Cells>(key(r,`${part}-cells`))?.value
  // A malformed imported fixed cell cannot be edited. Restore the printed constant
  // in the draft only and withhold the result until the corrected draft is checked.
  const draft=saved??last?.cells??emptyCells(a)
  const cells=draft.map(row=>row.map((value,j)=>{
    const c=a.columns[j]
    return c.min===c.max?String(c.min):value
  }))
  const fresh=!!last&&same(cells,last.cells)
  return {cells,first,last,fresh,seen:!!(saved||last),result:fresh?inspect(a,cells):undefined}
}

export function compare(db:Book&Pick<Vault,'put'>,r:FieldRow,a:Activity,part:Letter,cells:Cells){
  const {issue}=inspect(a,cells)
  if(issue)return issue
  const receipt:Receipt={cells,prediction:db.entry<string>(key(r,'prediction'))?.value??''}
  const original=key(r,`${part}-first`)
  if(!db.entry(original))db.put(original,receipt)
  db.put(key(r,`${part}-last`),receipt)
}

export const verdict=(result:ReturnType<typeof review>)=>result.notes.length?'Review the readings':
  result.calculation.outcome==='within'?'Within the limit':result.calculation.outcome==='outside'?'Outside the limit':'More evidence needed'

export function report(db:Book,r:FieldRow,a:Activity){
  const note=(part:'argument'|'prediction'|'challenge')=>db.entry<string>(key(r,part))?.value??''
  const lines=[a.title,'Mechanical Mastery · '+a.course+' · Week '+a.week+' · '+r.edition,
    sources[a.origin]+' · Ungraded classroom exercise',a.decision,target(a),a.collect,a.hold]
  if(a.rig)lines.push(a.rig,runRule)
  lines.push(a.calculate,'','Current prediction',note('prediction'))
  function record(label:string,cells:Cells,receipt?:Receipt){
    lines.push('',label)
    if(receipt)lines.push('Prediction at comparison',receipt.prediction||'No prediction recorded')
    lines.push(a.columns.map(c=>c.name+' ('+c.unit+')').join(' | '))
    cells.forEach(row=>lines.push(row.map(s=>s.trim()||'…').join(' | ')))
    if(!receipt)return
    const result=inspect(a,cells)
    if(result.issue){lines.push(result.issue.message);return}
    const c=result.calculation
    lines.push(labels(a).row.join(' | ')+' ('+labels(a).unit+')')
    c.readings.forEach((row,i)=>lines.push(String(i+1)+' · '+row.map(numberText).join(' | ')))
    lines.push(labels(a).target+' · '+measure(a,c),verdict(result),...result.notes)
  }
  for(const part of parts){
    const {cells,first,last,fresh,seen}=readSet(db,r,a,part)
    if(!seen)continue
    const name='Set '+part.toUpperCase()
    if(first)record(name+' · First comparison',first.cells,first)
    if(last&&(!first||last.prediction!==first.prediction||!same(last.cells,first.cells)))record(name+' · Latest comparison',last.cells,last)
    if(!fresh)record(name+' · Unchecked draft',cells)
  }
  if(a.course!=='physics1'||parts.some(part=>readSet(db,r,a,part).last))lines.push('',a.interpret,a.check)
  lines.push('My decision',note('argument'),'',a.repeat,'New conditions',note('challenge'),'',a.limitation)
  return lines.join('\n')+'\n'
}
