import {href} from '../catalog'
import {extended,earlierCases} from '../extended'
import type {Vault} from '../../core/vault'
import {evaluate,workbookKey} from '../mark'
import type {Exercise} from '../types'
import type {CaseEntry,CaseStage,Part,StudyCase} from './types'

export const caseFor=(course:string,week:string)=>extended.find(r=>r.course===course&&r.week===week)
export const caseUrl=(row:Pick<CaseEntry,'course'|'week'>)=>href(row.course,'case-'+row.week)
export function caseKey(row:CaseEntry,slot:Part|'plan'|'rubric'){
  const n=slot==='main'||slot==='transfer'?row[slot]:''
  return workbookKey(row.course,row.week,'case-'+row.edition+'-'+slot+n)
}

type Book=Pick<Vault,'entry'>
function lastChange(db:Book,row:CaseEntry){
  let at=-1
  for(const part of ['plan','main','transfer','rubric'] as const){
    const change=db.entry(caseKey(row,part))
    if(change?.value!=null)at=Math.max(at,change.at)
  }
  return at
}
/** A choice is stored by index. Never load a previous paper's answers
 * under today's option labels. Show the original paper to its owner. */
export function copies(db:Book,live:CaseEntry){
  return earlierCases.filter(e=>e.course===live.course&&e.week===live.week&&lastChange(db,e)>=0)
    .sort((a,b)=>lastChange(db,b)-lastChange(db,a))
}
export function workingCopy(db:Book,live:CaseEntry,requested?:string|null){
  if(requested===live.edition||!requested&&lastChange(db,live)>=0)return live
  const saved=copies(db,live)
  const selected=saved.find(e=>e.edition===requested)
  return selected??(lastChange(db,live)>=0?live:saved[0]??live)
}
export function copyUrl(row:CaseEntry){
  return caseUrl(row)+'?edition='+row.edition
}
export function caseHistory(db:Book,row:CaseEntry){
  const live=caseFor(row.course,row.week)!
  const saved=copies(db,live)
  const other=[live,...saved].filter(r=>r.edition!==row.edition)
  // A rewritten distractor does not make an otherwise familiar problem new.
  function familiar(part:Part){
    return other.some(r=>{
      const w=db.entry<StageWork>(caseKey(r,part))?.value
      return !!w&&(!!w.first||helped(w))
    })
  }
  const priorSetup=other.some(r=>{
    const w=db.entry<StageWork>(caseKey(r,'main'))?.value
    return !!w&&helped(w)
  })
  return {live,saved,other,main:familiar('main'),transfer:priorSetup||familiar('transfer')}
}

// A second wording neither doubles the amount of work done nor erases a
// successful first check. Attribute a review link to the original response.
export function caseProgress(db:Book,live:CaseEntry){
  const archived=copies(db,live)
  const editions=[live,...archived]
  const stages=(['main','transfer'] as const).map(part=>{
    const attempts=editions.flatMap(row=>{
      const first=db.entry<StageWork>(caseKey(row,part))?.value?.first
      return first?[{row,independent:!first.guided&&first.correct===row[part]}]:[]
    })
    const independent=attempts.some(a=>a.independent)
    return {part,independent,checked:!!attempts.length,review:independent?undefined:attempts[0]?.row}
  })
  return {editions,stages}
}

// Save the original argument and checked answers together. An edit is a
// draft until the learner asks for another check. Never grade the writing.
export type StageWork={
  entries:string[]
  argument:string
  hints:boolean[]
  viewed:boolean
  tries:number
  first:null|{entries:string[],argument:string,guided:boolean,correct:number}
  last:string[]
}
export const blankStage=(n:number):StageWork=>({
  entries:Array(n).fill(''),argument:'',hints:Array(n).fill(false),viewed:false,tries:0,first:null,last:[]
})
export const available=(w:StageWork)=>!!w.first||w.viewed
export const helped=(w:StageWork)=>w.viewed||w.hints.some(Boolean)
export const changed=(w:StageWork)=>w.entries.some((x,i)=>x!==w.last[i])
export function marks(stage:CaseStage,responses:string[]){
  return stage.tasks.map((q,i)=>evaluate(q,responses[i]??''))
}
export function checkStage(stage:CaseStage,w:StageWork,priorHelp=false):StageWork{
  if(!changed(w)||stage.tasks.length!==w.entries.length||w.tries>=100000)return w
  const checks=marks(stage,w.entries)
  if(checks.some(m=>m.state==='invalid'))return w
  const correct=checks.filter(m=>m.state==='correct').length
  const first=w.first??{entries:w.entries.slice(),argument:w.argument,guided:priorHelp||helped(w),correct}
  return {...w,tries:w.tries+1,last:w.entries.slice(),first}
}

export function answerText(task:Exercise,answer:string){
  if(!answer?.trim())return 'Unanswered'
  if(task.kind==='choice')return task.options[Number(answer)]?.text??'No matching option'
  return answer
}

export type WritingReview={opened:boolean,checked:boolean[],reflection:string}
export const initialReview:WritingReview={opened:false,checked:[false,false,false],reflection:''}
export function myWork(row:CaseEntry,problem:StudyCase,plan:string,a:StageWork,b:StageWork,review:WritingReview,
  sources:{title:string,text:string,pdf:string,href:string}[]=[]){
  const lines=[problem.title,'Mechanical Mastery · '+caseUrl(row)+' · '+row.edition,'',problem.setup,plan,'']
  for(const part of ['main','transfer'] as const){
    if(part==='transfer'&&!available(a))break
    const s=problem[part],w=part==='main'?a:b
    lines.push(part==='main'?'A. Original problem':'B. Changed conditions',s.brief)
    const figure=problem.drawings?.[part]
    if(figure)lines.push(figure.name,figure.description)
    if(s.math)lines.push(s.math)
    lines.push('')
    for(const [i,q] of s.tasks.entries()){
      lines.push((part==='main'?'A':'B')+(i+1)+' · '+q.prompt)
      if(q.math)lines.push(q.math)
      if(q.kind==='number')lines.push(q.label+(q.unit?' ('+q.unit+')':''))
      if(w.first)lines.push('First check — '+answerText(q,w.first.entries[i]))
      if(w.tries>1)lines.push('Latest check — '+answerText(q,w.last[i]))
      if(!w.first||w.entries[i]!==w.last[i])lines.push('Draft — '+answerText(q,w.entries[i]))
    }
    lines.push('',s.defend)
    if(w.first&&w.first.argument!==w.argument)lines.push('At first check',w.first.argument||'No argument entered.')
    lines.push('Current argument',w.argument,'')
    if(w.first)lines.push('First check · '+w.first.correct+' of '+s.tasks.length+' correct · '+(w.first.guided?'with help':'without help'),'')
  }
  if(available(a)&&available(b)&&review.opened){
    lines.push('My writing review',...problem.rubric.map((question,i)=>(review.checked[i]?'[x] ':'[ ] ')+question),review.reflection,'')
  }
  if(available(a)&&available(b)&&sources.length){
    lines.push('Textbook sections')
    for(const s of sources)lines.push(s.title,s.text+' · '+s.pdf,s.href,'')
  }
  return lines.join('\n')+'\n'
}
