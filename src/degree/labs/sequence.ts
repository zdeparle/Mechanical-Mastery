import type {Exercise} from '../types'
import type {Investigation,InvestigationEntry} from './types'
import type {VisibleTable} from './record'
import {withheld} from './withheld'
import {affected,deferred,followup,interimFeedback} from './followup'

export type Trial={
  id:string,label:string,prompt:string,text:string,
  cells:[number,number][],defer:number[],affected:number[],report:boolean
}
export type Forecast={text:string}
type Location=Pick<InvestigationEntry,'course'|'week'>
const address=(row:Location)=>row.course+'/'+row.week
export const publicTitle=(row:Location,title:string)=>followup[address(row)]?.title??title

/** Reworded leads and choices remove disclosures while preserving the original
 * measurements, scoring keys, feedback and references of a published record. */
export function publicCopy(row:Location,data:Investigation):Investigation{
  const change=followup[address(row)]
  if(!change)return data
  return {...data,title:change.title??data.title,question:change.question??data.question,
    predict:change.predict??data.predict,
    context:data.context.map((s,i)=>({...s,text:change.context?.[i]??s.text})),
    record:{...data.record,method:change.method??data.record.method},
    tasks:data.tasks.map((q,i):Exercise=>{
      const prompt=change.taskPrompts?.[i+1]??q.prompt
      return q.kind==='number'?{...q,prompt}:{...q,prompt,
        options:q.options.map((o,j)=>({...o,text:change.optionText?.[i+1]?.[j]??o.text}))}
    }),
    report:{...data.report,brief:change.reportBrief??data.report.brief}}
}

/** Trials open in source order. Some involve only a change of operating
 * conditions. Six records release a second set of readings separately. */
export function sequence(row:Location):Trial[]{
  const key=address(row),table=withheld[key],copy=followup[key]
  const later=(copy?.stages??[]).map(t=>({...t,cells:t.cells??[],affected:t.affected??[]}))
  if(!table)return later
  const cells=table.cells.filter(([i,j])=>!later.some(s=>s.cells.some(([x,y])=>x===i&&y===j)))
  return [{id:'readings',label:copy?.first?.label??table.label,prompt:copy?.first?.prompt??table.prompt,
    text:'',cells,defer:deferred[key],affected:affected[key],report:true},...later]
}

export function availableTable(record:Investigation['record'],pending:Trial[]):VisibleTable{
  const rows:VisibleTable['rows']=record.rows.map(row=>row.slice())
  for(const t of pending)for(const [r,c] of t.cells)rows[r][c]=null
  return {...record,rows}
}

function interim(key:string,n:number,task:Exercise):Exercise{
  const m=interimFeedback[key]?.[n]
  return m?{...task,check:m.check??task.check,
    solution:task.solution.map((s,i)=>({...s,text:m.solution?.[i]??s.text}))}:task
}

/** A task may remain available while an earlier numbered one is waiting.
 * An untried task becomes guided only if a release gave away the result. */
export function viewAt(row:Location,lab:Investigation,count:number){
  const trials=sequence(row),seen=trials.slice(0,count),pending=trials.slice(count)
  const table=availableTable(lab.record,pending)
  const reserved=pending.flatMap(t=>t.defer)
  const guided=seen.flatMap(t=>t.affected)
  const problems=lab.tasks.map((task,i)=>{
    const n=i+1
    const given=pending.find(t=>t.defer.includes(n))
    return {n,waiting:given?.label,guided:guided.includes(n),
      task:given?undefined:pending.length?interim(address(row),n,task):task}
  })
  return {trials,seen,pending,table,problems,reserved,reportReady:!pending.some(t=>t.report)}
}
