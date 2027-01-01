import type {Vault} from '../../core/vault'
import {courses,href,type Course} from '../catalog'
import {weeks} from '../editions'
import {problemKey,workbookKey,type WeekEntry} from '../mark'
import {pairedProblems} from '../connections/pairs'
import {connectionProgress} from '../connections/record'
import {practiceEntry,practiceTime} from '../first'
import {previous} from '../previous'
import {writing} from '../assignments'
import {copyKey,guideKey,assignments,summary,type Copy,type Reflection} from '../writing/record'
import {entryKey,type Response} from '../entry/record'
import {readiness} from '../readiness'
import {investigationFor,labKey,labUrl} from '../labs/record'
import {sequence,type Forecast} from '../labs/sequence'
import {caseFor,caseKey,caseProgress,caseUrl,copyUrl,changed,type StageWork} from '../cases/record'
import {exampleId,exampleProgress,guidedAt} from '../tutorial/record'
import {byWeek} from '../recall/queue'
import {deriveAt} from '../derivations'
import {formulaProgress} from '../algebra/record'
import {trail,early,roundPath} from '../recall/record'
import {pendingOrder,type Script} from '../paper'
import {fieldNotes} from '../field'
import {history as fieldHistory,key as fieldKey} from '../field/progress'
import {fromLesson,isDesign} from '../project/brief'
import {decisionKey,hasDecision,type Decision} from '../project/evidence'

type Book=Pick<Vault,'get'|'entry'>
export {recordPath} from './path'
export type ExamLog={active:Script[],finished:Script[]}
export const courseAt=(term:number,preferred:string)=>{
  const options=courses.filter(c=>c.term===term)
  return options.find(c=>c.id===preferred)??options[0]??courses[0]
}
function counts(db:Book,keys:string[],path:string,former?:Record<number,string[]>){
  const items=keys.map((key,i)=>{
    const entry=practiceEntry(db,key)
    const w=entry?.value
    const prior=previous(db,key,former?.[i+1])
    return {number:i+1,path:path+'#problem-'+(i+1),older:prior.length,
      at:practiceTime(db,key,entry),
      touchedAt:entry&&w&&(w.tries||w.help||w.reveal||w.entry.trim())?entry.at:-1,
      outcome:w?.first??'open',
      editing:!!w&&w.entry!==w.submitted,
      tried:!!w?.tries,usedHelp:!!(w?.help||w?.reveal),
      opened:!!(w?.entry.trim()||w?.tries||w?.help||w?.reveal)}
  })
  const checked=items.filter(i=>i.tried)
  const missed=checked.filter(i=>i.outcome==='miss')
  const guided=checked.filter(i=>i.outcome==='guided')
  const first=checked.filter(i=>i.outcome==='met')
  const revealed=items.filter(i=>!i.tried&&i.usedHelp)
  return {items,total:keys.length,tried:checked.length,at:Math.max(-1,...checked.map(q=>q.at)),missed:missed.length,guided:guided.length,first:first.length,
    revealed:revealed.length,earlier:items.reduce((n,i)=>n+i.older,0)}
}

function assignment(db:Book,row:WeekEntry){
  const entry=db.entry<string>(workbookKey(row.course,row.id,'notes'))
  const draft=entry?.value
  const copy=db.get<Copy>(copyKey(row))
  const started=!!draft?.trim()||!!copy?.text.trim()
  const pub=writing.find(g=>g.course===row.course)
  const item=pub?.items.find(t=>row.id===t.week)
  const info=item?{row,...item}:null
  const notes=info?assignments(db,info):[]
  const {shown,revisit,unread}=summary(notes)
  const critique=info?db.get<Reflection>(guideKey(info)):null
  // An older review can be closed again. A stored false flag is still
  // evidence of opening it, even if the student did the work on paper.
  const seen=!!copy||db.get<boolean>(workbookKey(row.course,row.id,'review'))!==undefined
  return {started,seen,draftAt:draft?.trim()?entry!.at:-1,available:!!item,checked:shown+revisit,total:notes.length,
    shown,revisit,unread,commented:!!critique?.response.trim(),
    revised:!!draft?.trim()&&!!copy?.text.trim()&&draft!==copy.text,
    path:href(row.course,row.id)+'#assignment'}
}

function notebook(db:Book,row:WeekEntry){
  const study=fieldNotes.find(r=>r.course===row.course&&r.week===row.id)
  if(!study)return
  const {recent}=fieldHistory(db,study)
  const r=recent.row
  const compared=!!db.get(fieldKey(r,'a-first'))
  const decision=!!db.get<string>(fieldKey(r,'argument'))?.trim()
  const repeat=!!db.get<string>(fieldKey(r,'challenge'))?.trim()
  return {title:r.title,path:recent.resume,at:recent.at,compared,decision,repeat}
}

function design(db:Book,row:WeekEntry){
  if(!isDesign(row.course))return
  const draft=db.entry<Decision>(decisionKey(row.course,row.id))
  const note=draft?.value
  return {path:fromLesson(row.course,row.id),at:note&&hasDecision(note)?draft!.at:-1,
    version:!!note?.version.trim(),decision:!!note?.decision.trim(),basis:!!note?.basis.trim(),next:!!note?.next.trim()}
}

function investigation(db:Book,unit:WeekEntry){
  const row=investigationFor(unit.course,unit.id)
  if(!row)return
  const path=labUrl(row)
  const questions=counts(db,Array.from({length:row.tasks},(_,i)=>labKey(row,`q${i+1}`)),path,row.former)
  const report=!!db.get<string>(labKey(row,'report'))?.trim()
  const prediction=!!db.get<string>(labKey(row,'prediction'))?.trim()
  // Match LabReader's order even if the second release synchronizes first.
  // The full-table reader showed everything without saving any trial releases.
  const earlier=!!db.get<boolean>(labKey(row,'opened'))
  const first=db.entry<Forecast>(labKey(row,'release1'))
  const second=db.entry<Forecast>(labKey(row,'release2'))
  const seen=earlier?row.trials:first?.value?second?.value?2:1:0
  const remaining=sequence(row).slice(seen)
  const reserved=remaining.flatMap(trial=>trial.defer)
  const predictionDraft=prediction&&!earlier&&!db.get(labKey(row,'staged'))&&!first?.value
  const draft=remaining.length?db.entry<string>(labKey(row,seen?'forecast2':'forecast1')):undefined
  const pending=draft?.value?.trim()?{at:draft.at,path:path+'#forecast'}:undefined
  const releases=[first,second].slice(0,row.trials).flatMap(e=>e?.value?[e]:[])
  const at=Math.max(-1,...questions.items.map(i=>i.touchedAt),pending?.at??-1,...releases.map(e=>e.at),
    ...(['prediction','report'] as const).map(k=>{
      const e=db.entry<string>(labKey(row,k))
      return e?.value?.trim()?e.at:-1
    }))
  return {title:row.title,path,at,questions,report,prediction,predictionDraft,reserved,hasTrial:remaining.length>0,
    released:releases.length,trials:row.trials,pending,forecasts:releases.filter(e=>e.value?.text.trim()).length}
}

function extended(db:Book,unit:WeekEntry){
  const row=caseFor(unit.course,unit.id)
  if(!row)return
  const {stages,editions}=caseProgress(db,row)
  const review=stages.find(s=>s.review)?.review
  const drafts:{path:string,at:number}[]=[]
  for(const copy of editions){
    const address=editions.length>1?copyUrl(copy):caseUrl(copy)
    const plan=db.entry<string>(caseKey(copy,'plan'))
    const main=db.get<StageWork>(caseKey(copy,'main'))
    if(plan?.value?.trim()&&!main?.first&&!main?.viewed)drafts.push({at:plan.at,path:address+'#plan'})
    for(const part of ['main','transfer'] as const){
      const draft=db.entry<StageWork>(caseKey(copy,part))
      const value=draft?.value
      if(draft&&value&&(value.first?changed(value):value.argument.trim()||value.entries.some(v=>v.trim())||value.hints.some(Boolean)||value.viewed))
        drafts.push({at:draft.at,path:address+'#'+part})
    }
  }
  const pending=drafts.sort((a,b)=>b.at-a.at)[0]
  return {title:row.title,path:review?copyUrl(review):caseUrl(row),pending,
    checked:stages.filter(s=>s.checked).length,first:stages.filter(s=>s.independent).length}
}

export function detailsFor(db:Book,row:WeekEntry,today:number){
  const path=href(row.course,row.id)
  const problem=deriveAt(row.course,row.id)
  const formula=problem?formulaProgress(db,problem):null
  const tutorial=guidedAt(row.course,row.id)
  const example=tutorial?{path:path+'#'+exampleId(tutorial.example),...exampleProgress(db,tutorial)}:null
  const set=counts(db,row.problems.map((_,i)=>problemKey(row,i)),path,row.former)
  const report=assignment(db,row)
  const field=notebook(db,row)
  const project=design(db,row)
  const lab=investigation(db,row)
  const pair=extended(db,row)
  const links=pairedProblems.filter(r=>r.to===row.course&&r.after===row.id).map(r=>connectionProgress(db,r))
  const topic=byWeek.get(row)
  const memory=topic?trail(db,topic).map(r=>({
    part:r.variant,answered:!!r.answer,skipped:!!r.answer?.value.skipped,helped:!!r.answer?.value.helped,
    early:early(r),path:r.opened?roundPath(r,row.course):undefined,due:r.due,opened:!!r.opened,
    at:r.answer?.at??r.opened?.at??-1,
    ready:!r.answer&&(!!r.opened||r.due<=today)
  })):[]
  const revisit=!!(links.some(link=>link.first<link.checked)||formula?.revisit||set.missed+set.guided+set.revealed+report.revisit||
    lab&&(lab.questions.missed+lab.questions.guided+lab.questions.revealed)||pair&&pair.checked>pair.first)
  const active=!!(links.some(link=>link.at>=0)||formula&&formula.at>=0||example&&example.at>=0||set.items.some(i=>i.opened)||report.started||report.seen||
    lab&&(lab.pending||lab.questions.items.some(i=>i.opened)||lab.prediction||lab.report||lab.released)||
    pair?.pending||pair?.checked||memory.length||(field?.at??-1)>=0||(project?.at??-1)>=0)
  return {row,path,set,report,lab,pair,links,memory,revisit,active,example,formula,field,project}
}
export type WeeklyRecord=ReturnType<typeof detailsFor>
export type QuestionTallies=WeeklyRecord['set']
export function combine(sets:QuestionTallies[]){
  return sets.reduce((all,q)=>({
    total:all.total+q.total,tried:all.tried+q.tried,first:all.first+q.first,guided:all.guided+q.guided,
    missed:all.missed+q.missed,revealed:all.revealed+q.revealed,earlier:all.earlier+q.earlier
  }),{total:0,tried:0,first:0,guided:0,missed:0,revealed:0,earlier:0})
}
export function courseRecord(db:Book,c:Course,history:ExamLog,today:number){
  const rows=weeks.filter(w=>w.course===c.id).map(w=>detailsFor(db,w,today))
  const active=history.active.filter(a=>a.course===c.id).sort(pendingOrder)
  const finished=history.finished.filter(a=>a.course===c.id).sort((a,b)=>b.finished-a.finished)
  const entry=readiness.find(e=>e.course===c.id)
  const checks=entry?entry.skills.map((_,i)=>{
    const initial=db.get<Response>(entryKey(entry,i,'initial','answer'))
    const follow=initial&&db.get<Response>(entryKey(entry,i,'followup','answer'))
    return {tried:!!initial&&!initial.skipped,skipped:!!initial?.skipped,follow:!!follow&&!follow.skipped}
  }):[]
  const labs=rows.flatMap(w=>w.lab?[w.lab]:[])
  const cases=rows.flatMap(w=>w.pair?[w.pair]:[])
  const memory=rows.flatMap(w=>w.memory)
  const examples=rows.flatMap(r=>r.example?[r.example]:[])
  const formulae=rows.flatMap(w=>w.formula?[w.formula]:[])
  const connected=rows.flatMap(r=>r.links)
  return {c,rows,active,finished,checks,connected,today,
    formulae:formulae.length,derived:formulae.filter(q=>q.submitted).length,derivedFirst:formulae.filter(q=>q.independent).length,
    decisions:examples.reduce((n,e)=>n+e.tried,0),
    passedOver:examples.reduce((n,e)=>n+e.skipped,0),
    ready:memory.filter(v=>v.ready).length,
    returned:memory.filter(v=>v.answered&&!v.skipped).length,
    skipped:memory.filter(v=>v.skipped).length,
    set:combine(rows.map(r=>r.set)),lab:combine(labs.map(l=>l.questions)),
    reports:labs.filter(l=>l.report).length,labs:labs.length,
    checked:cases.reduce((n,r)=>n+r.checked,0),parts:cases.length*2,
    written:rows.filter(w=>w.report.started).length,
    revised:rows.filter(w=>w.report.revised).length,
    flagged:rows.reduce((n,r)=>n+r.report.revisit,0)}
}
export type CourseRecord=ReturnType<typeof courseRecord>
