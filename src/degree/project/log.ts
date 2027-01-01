import type {Vault} from '../../core/vault'
import {assemblyNotes} from './assembly/record'
import {href} from '../catalog'
import {driveList} from '../books/design'
import {pages} from '../books/editions'
import {readingId} from '../reading-id'
import {weeks} from '../editions'
import {investigationFor,labKey} from '../labs/record'
import {workbookKey} from '../mark'
import {builds,isDesign,requirements,scope,scanner,type Build,type RequirementId} from './brief'
import {auditBoard,checkClaim,claims,compare,decisionKey,evidenceKey,fields,hasDecision,hasEvidence,noDecision,noDefense,noEvidence,outcome,
  type Decision,type Defense,type Evidence} from './evidence'

type Storage=Pick<Vault,'get'|'entry'>
export const milestones=[
  'What would make the custodian reject an otherwise sharp image?',
  'Choose a requirement. Could two reviewers apply your rule to the same record and disagree?',
  'Which mix of jobs could reverse your timing recommendation?',
  'At what interface could a complete set of requests become an incomplete image?',
  'Which concept would you reconsider if a single constraint changed?',
  'Which change of priority puts your preferred concept in doubt?',
  'Do all the proposed subsystems assume the same speed and exposure?',
  'Which terms actually share a cause in the position budget?',
  'Which event fixes the required stroke at the upper speed?',
  'How long could a sheet already be warm before a retry starts?',
  'What independent evidence would expose a false indication of completion?',
  'Would an unselected replacement part still fit the assembly?',
  'Which known fault must your procedure catch before trial data are useful?',
  'Name the specific design revision you would carry into integration and any conditions on that decision.',
  'What changed between the approved specification and the assembly record?',
  'Which received part needs a disposition from someone other than the assembler?',
  'Can a correct total count conceal a missing or duplicate row?',
  'Which marks did you keep out of the calibration?',
  'What prediction would distinguish a good fit from the wrong mode?',
  'Could a late event from an earlier job close the current job?',
  'Which missing timestamp would force you to repeat a run?',
  'What did the second pass reproduce, including any systematic error?',
  'At what point in the pass could an average speed hide excessive motion?',
  'What do the combined conditions show that the single changes missed?',
  'Which result would make you abandon your explanation for the change?',
  'Which acceptance disappeared when the source identities were checked?',
  'What change in service would require recalibration or a new trial?',
  'What is the strongest claim a skeptical reviewer could defend from this exact record?'
]
export const timeline=weeks.filter(w=>isDesign(w.course)).map((w,i)=>{
  const study=driveList[w.course][Number(w.id)-1]
  return {study,designPath:href(w.course,w.id)+'#'+readingId(w.course,w.id,0),
  citation:'Shigley’s · 11th edition · Section '+study.section+' · '+pages(study),
  course:w.course,week:w.id,title:w.title,step:i+1,term:w.course==='capstone1'?7:8,
  prompt:milestones[i],path:href(w.course,w.id),lab:investigationFor(w.course,w.id)}
})

function date(at?:number){return at?new Date(at).toISOString():''}
export function logRows(db:Storage){
  return timeline.map(w=>{
    const entry=db.entry<Decision>(decisionKey(w.course,w.week))
    const work=db.entry<string>(workbookKey(w.course,w.week,'notes'))
    const prediction=w.lab?db.get<string>(labKey(w.lab,'prediction')):undefined
    const report=w.lab?db.get<string>(labKey(w.lab,'report')):undefined
    const forecasts=w.lab?([1,2] as const).flatMap(i=>{
      const locked=db.get<{text:string}>(labKey(w.lab!,`release${i}`))
      const text=locked?.text??db.get<string>(labKey(w.lab!,`forecast${i}`))
      return text?.trim()?[{label:(locked?'Forecast ':'Draft forecast ')+i,text}]:[]
    }):[]
    const decision=entry?.value??noDecision
    return {...w,decision,assignment:work?.value??'',prediction,forecasts,report,
      started:hasDecision(decision),at:entry?.at,notesAt:work?.at}
  })
}

export function readBoard(db:Storage,build:Build){
  const rows=Object.fromEntries(requirements.map(r=>[r.id,db.get<Evidence>(evidenceKey(build,r.id))??noEvidence])) as Record<RequirementId,Evidence>
  const defense=db.get<Defense>(evidenceKey(build,'review'))??noDefense
  return {build,rows,defense,...auditBoard(rows)}
}
export const defensePrompts:Record<keyof Defense,string>={
  recommendation:'What do you recommend for this configuration? State the exact conditions.',
  objection:'What is the strongest objection to that recommendation?',
  reply:'Which observation answers the objection, or how would you narrow the claim?',
  action:'What would you check next, and which earlier evidence would that reopen?'
}

export function exportNotebook(db:Storage){
  const lines=['Mechanical Mastery · Senior design notebook',scanner,scope,
    'Student work · self-assessed. Each calculated comparison applies to the supplied observation only.',
    '','PROJECT LOG']
  for(const w of logRows(db)){
    if(!w.started&&!w.assignment.trim()&&!w.prediction?.trim()&&!w.forecasts.length&&!w.report?.trim())continue
    const d=w.decision
    lines.push('','Term '+w.term+' · Week '+w.week+' · '+w.title,w.path)
    lines.push('Machine design · '+w.study.title,w.citation,w.designPath,'Design prompt · '+w.study.record)
    if(w.assignment.trim())lines.push('Assignment · '+date(w.notesAt),w.assignment)
    if(w.started){
      const tags=requirements.filter((_,i)=>d.tags[i]==='1').map(r=>r.id)
      lines.push('Decision log · '+date(w.at),w.prompt)
      if(d.version.trim())lines.push('Revision · '+d.version)
      if(tags.length)lines.push('Requirements · '+tags.join(', '))
      lines.push('Decision',d.decision,'Evidence and assumptions',d.basis,'Reopen if',d.next)
    }
    if(w.lab&&(w.prediction?.trim()||w.forecasts.length>0||w.report?.trim())){
      lines.push('Separate investigation · '+w.lab.title)
      if(w.prediction?.trim())lines.push('Prediction',w.prediction)
      for(const f of w.forecasts)lines.push(f.label,f.text)
      if(w.report?.trim())lines.push('Report',w.report)
    }
  }
  lines.push('','REQUIREMENTS',...requirements.map(r=>r.id+' · '+r.rule))
  for(const build of builds){
    const {rows,defense}=readBoard(db,build.id)
    if(!Object.values(rows).some(hasEvidence)&&!Object.values(defense).some(v=>v.trim()))continue
    lines.push('','REVIEW · '+build.name)
    for(const {id,title} of requirements){
      const e=rows[id]
      lines.push('',id+' · '+title+' · '+claims[e.claim])
      if(!hasEvidence(e))continue
      lines.push('Source',e.source,'Condition',e.condition)
      if(id==='R1')lines.push('Field coverage · '+(e.coverage||'unverified'))
      for(const [key,label,unit] of fields[id]){
        if(key==='second'&&id==='R4'&&e.coverage==='yes')continue
        const name=id==='R4'&&key==='value'&&e.coverage==='yes'?'Time to both events':label
        const input=id==='R4'&&e.coverage==='yes'&&key==='value'?'extra':key
        lines.push(name+(unit?' ('+unit+')':'')+' · '+(e[input]||'No entry'))
      }
      const result=compare(id,e)
      lines.push(outcome[result.kind]+' · '+result.detail,'Reasoning',e.reason,'Next check',e.next)
      const issue=checkClaim(id,e)
      if(issue)lines.push('Unresolved · '+issue)
    }
    for(const key of Object.keys(defensePrompts) as (keyof Defense)[]){
      if(defense[key].trim())lines.push('',defensePrompts[key],defense[key])
    }
  }
  lines.push(...assemblyNotes(db))
  return lines.join('\n')+'\n'
}
