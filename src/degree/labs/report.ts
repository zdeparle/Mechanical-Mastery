import {findCourse,href} from '../catalog'
import {assignmentFor} from '../entry/assignment'
import {csv,labUrl,readSelection,type Selection} from './record'
import type {Forecast,viewAt} from './sequence'
import {analysisTable,missingField} from './statistics'
import type {Investigation,InvestigationEntry} from './types'

export const forecastText=(forecast?:Forecast)=>forecast?.text.trim()?forecast.text:
  forecast?'Opened without a written forecast.':'These results were already available in your earlier visit.'

type Notes={
  prediction?:string
  replies:(Forecast|undefined)[]
  answers:(string|undefined)[]
  report:string
  selection?:Selection
}

/** Preserve the reasoning and the precise synthetic record needed to read
 * it offline. Keep drafts in plain text and only fixed headings and numeric
 * observations in the separate CSV. No hints, feedback or answer keys. */
export function labReport(row:InvestigationEntry,lab:Investigation,view:ReturnType<typeof viewAt>,notes:Notes){
  if(!view.reportReady||view.pending.length)throw Error('Open the remaining comparisons before downloading your report.')
  const {table}=view
  const reading=assignmentFor(href(row.course,row.week))
  const lines=[findCourse(row.course)!.title+' · Week '+row.week,row.title,
    'Synthetic data · Mechanical Mastery · '+labUrl(row)+' · '+row.edition,'',lab.question,'']
  if(lab.drawing)lines.push(lab.drawing.name,lab.drawing.description,'')
  lines.push('Before opening the record',lab.predict,notes.prediction?.trim()?notes.prediction:'No written prediction.','')
  for(const [i,t] of view.seen.entries()){
    lines.push(t.label,t.prompt,forecastText(notes.replies[i]),...(t.text?[t.text]:[]),'')
  }
  lines.push('Model and assumptions')
  for(const step of lab.context){
    lines.push(step.text)
    if(step.math)lines.push(step.math)
    if(step.program)lines.push(step.program.source)
  }
  lines.push('','Synthetic observations',table.title,table.method,'',csv(table).trimEnd().replaceAll('\r\n','\n'),'')
  if(notes.selection){
    const data=analysisTable(row,table)
    const selected=readSelection(data,notes.selection)
    const {x,y,mask}=selected
    const missing=missingField(data,selected)
    const rows=Array.from(mask,(v,i)=>v==='1'?String(i+1):'').filter(Boolean)
    if(rows.length)lines.push('My table selection','x · '+table.columns[x],'y · '+table.columns[y],'Rows · '+rows.join(', '),...(missing?[missing.note]:[]),'')
  }
  lines.push('My answers')
  for(const {n,task} of view.problems){
    if(!task)continue
    const entry=notes.answers[n-1]?.trim()
    const value=entry&&task.kind==='choice'?task.options[Number(entry)]?.text:entry
    lines.push(n+'. '+task.prompt)
    if(task.math)lines.push(task.math)
    lines.push(task.kind==='number'?task.label+(task.unit&&task.unit!=='count'?' ('+task.unit+')':''):'Decision',value||'No entry.','')
  }
  lines.push(lab.report.title,lab.report.brief,...lab.report.deliverables,'','My report',notes.report,'')
  if(reading)lines.push('Textbook reading',reading.text+' · '+reading.pdf,reading.href,'')
  return lines.join('\n')+'\n'
}
