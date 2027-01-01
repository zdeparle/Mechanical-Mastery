import {resume} from '../paper'
import {reviewPath} from '../recall/record'
import {entryPath} from '../entry/record'
import {href} from '../catalog'
import {papers} from '../papers'
import {defenseFor} from '../advising/model'
import type {CourseRecord,WeeklyRecord} from './track'

export const groups={
  all:'All weeks',
  unfinished:'Untried problems',
  first:'Missed or guided first tries',
  edit:'Unchecked edits',
  writing:'Writing marked for review',
  lab:'Investigations',
  project:'Extended problems',
  linked:'Across courses',
  recall:'Memory practice',
  formula:'Formula problems'
}
export type Group=keyof typeof groups
export function groupFor(row:WeeklyRecord,key:Group){
  switch(key){
    case 'all':return true
    case 'unfinished':return row.set.tried<row.set.total
    case 'linked':return row.links.length>0
    case 'recall':return row.memory.length>0
    case 'formula':return !!row.formula
    case 'first':return !!(row.links.some(q=>q.first<q.checked)||row.formula?.submitted&&row.formula.revisit||row.set.missed+row.set.guided||row.lab&&(row.lab.questions.missed+row.lab.questions.guided)||row.pair&&row.pair.first<row.pair.checked)
    case 'edit':return row.links.some(q=>q.editing)||!!(row.formula?.submitted&&row.formula.editing)||row.set.items.some(q=>q.editing)||!!row.lab?.questions.items.some(q=>q.editing)
    case 'writing':return row.report.revisit>0
    case 'lab':return !!row.lab
    case 'project':return !!row.pair
  }
}
export const quantity=(n:number,singular:string,plural=singular+'s')=>n+' '+(n===1?singular:plural)
export const paperName=(form:string)=>(form.startsWith('mid')?'Midterm ':'Final ')+form.slice(-1).toUpperCase()
/** Return to the section that actually accepts the next piece of work.
 * Keep an investigation's initial prediction distinct from a held-out trial. */
export function labDraft(row:WeeklyRecord){
  const lab=row.lab
  if(!lab||lab.at<0)return
  if(lab.predictionDraft)return {at:lab.at,action:'Continue your prediction',path:lab.path+'#prediction',
    reason:lab.title+' · Finish your prediction before opening the observations.'}
  const edit=lab.questions.items.filter(i=>i.editing&&!lab.reserved.includes(i.number))
    .sort((a,b)=>b.touchedAt-a.touchedAt)[0]
  if(lab.pending&&(!edit||lab.pending.at>edit.touchedAt))return {...lab.pending,action:'Continue the forecast',
    reason:lab.title+' · Check your prediction before revealing the next measurements.'}
  if(edit)return {at:edit.touchedAt,action:'Open week '+row.row.id+' investigation, problem '+edit.number,
    path:edit.path,reason:'Your investigation has an unchecked change. Revisit the data and check your answer.'}
}
export function labStep(row:WeeklyRecord){
  const lab=row.lab
  if(!lab||lab.at<0)return
  const draft=labDraft(row)
  if(draft)return draft
  const available=lab.questions.items.filter(i=>!i.tried&&!lab.reserved.includes(i.number))
  const unanswered=available.find(i=>i.opened)??available[0]
  const start={at:lab.at,action:'Continue the week '+row.row.id+' investigation'}
  if(unanswered)return {...start,path:unanswered.path,reason:lab.title+' · Problem '+unanswered.number+' is still unchecked.'}
  if(lab.hasTrial)return {...start,path:lab.path+'#forecast',
    reason:lab.title+' · Predict the result, then open the next trial to check your reasoning.'}
  if(!lab.report)return {...start,path:lab.path+'#report',
    reason:lab.title+' · Compare the observations with your prediction in the report.'}
}
const latestSet=(book:CourseRecord)=>book.rows.filter(r=>r.set.tried>0)
  .sort((a,b)=>b.set.at-a.set.at||b.row.id.localeCompare(a.row.id))[0]

/** Checking the short set is a handoff to the week's longer work. This
 * list is optional and separate from the learner's chosen destination. */
export function finishWeek(book:CourseRecord,selected?:WeeklyRecord){
  const r=selected??latestSet(book)
  if(book.active.length||!r||!r.set.total||r.set.tried<r.set.total)return
  const {row,formula,report,lab,pair,field,project}=r
  const items:{action:string,path:string,reason:string}[]=[]
  if(formula&&(!formula.submitted||formula.editing||!formula.correct)){
    items.push({action:formula.editing?'Check your expression':formula.submitted?'Rework the formula':'Derive the formula',
      path:formula.path,reason:formula.title})
  }
  if(!report.started||!report.seen||report.unread||report.revisit){
    const action=!report.started?'Write the take-home assignment':report.revisit?'Revise the assignment':'Check your argument'
    const reason=!report.started?report.seen?'You opened the review. Close it and reconstruct your own argument.':
      'Write down your assumptions and show how they lead to your decision.':
      report.revisit?'Return to the points you flagged and cite the evidence for each change.':
      'Compare your work with the criteria. Mark each point you can justify.'
    items.push({action,path:report.path,reason})
  }
  if(lab){
    const pending=labStep(r)
    if(pending)items.push(pending)
    else if(lab.questions.tried<lab.questions.total||lab.hasTrial||!lab.report){
      items.push({action:'Start the investigation',path:lab.path,reason:lab.title})
    }
  }
  if(field&&(!field.compared||!field.decision||!field.repeat)){
    items.push({action:field.at<0?'Open field notes':'Continue field notes',path:field.path,reason:field.title})
  }
  if(pair&&(pair.checked<2||pair.pending)){
    items.push({action:pair.checked||pair.pending?'Continue the two-part problem':'Try the two-part problem',
      path:pair.pending?.path??pair.path,reason:pair.title})
  }
  for(const link of r.links)if(link.checked<2||link.editing){
    const i=link.items.findIndex(item=>item.editing||!item.tried)
    items.push({action:'Connect the two subjects',path:link.path+(i>=0?'#problem-'+(i+1):''),reason:link.row.title})
  }
  if(project&&(!project.version||!project.decision||!project.basis||!project.next)){
    items.push({action:'Record the design decision',path:project.path,
      reason:'Name the scanner revision, cite the evidence and state what would change your decision.'})
  }
  const stage=row.id==='07'?'mid':row.id==='14'?'final':undefined
  if(stage&&papers.some(p=>p.current&&p.course===row.course&&p.id===stage+'-a')&&
    !book.finished.some(s=>s.form.startsWith(stage+'-'))){
    items.push({action:stage==='mid'?'Choose a midterm':'Choose a final',path:href(row.course)+'#exams',
      reason:'Try one paper when you’re ready. Keep the other form for a fresh attempt after review.'})
  }
  return {week:row.id,title:row.title,items,model:defenseFor(row.course,row.id)}
}

export function nextStep(book:CourseRecord){
  const paper=book.active[0]
  if(paper)return {action:'Resume '+paperName(paper.form),path:resume(paper),
    reason:paper.deadline?'The timer continues while you are away. If time has elapsed, open the submitted report.':'You have an open paper. Finish it when you can set aside time to check your work.'}
  if(book.ready)return {action:'Practice from memory',path:reviewPath(book.c.id),
    reason:quantity(book.ready,'question')+(book.ready===1?' is':' are')+' ready for this subject. Try one before reopening the lesson.'}
  for(const row of book.rows){
    const edit=row.set.items.find(q=>q.editing)
    if(edit)return {action:'Open week '+row.row.id+', problem '+edit.number,
      path:edit.path,reason:'You have an unchecked change. Compare it with the question before submitting it.'}
    if(row.lab?.questions.items.some(q=>q.editing)){
      const draft=labDraft(row)
      if(draft)return draft
    }
  }
  const link=book.connected.filter(q=>q.editing).sort((a,b)=>b.at-a.at)[0]
  if(link){
    const i=link.items.findIndex(q=>q.editing)
    return {action:'Check problem '+(i+1),path:link.path+'#problem-'+(i+1),
      reason:link.row.title+' · You have an unchecked answer. Check which model applies before you submit.'}
  }
  const draft=book.rows.filter(r=>r.formula?.editing).sort((a,b)=>b.formula!.at-a.formula!.at)[0]
  if(draft?.formula)return {action:'Continue week '+draft.row.id+' formula',path:draft.formula.path,
    reason:draft.formula.submitted?'You have edited the expression since checking it. Review the units and check your revision.':'You have an expression in progress. Check its dimensions and try a limiting case.'}
  const marked=book.rows.find(r=>r.report.revisit)
  if(marked)return {action:'Revise week '+marked.row.id,path:marked.report.path,
    reason:'You flagged a point in your written work. Add a calculation or explain which assumption supports it.'}
  const ongoing=book.rows.filter(r=>r.example&&r.example.at>=0&&r.example.tried+r.example.skipped<2)
    .sort((a,b)=>b.example!.at-a.example!.at)[0]
  if(ongoing)return {action:'Continue week '+ongoing.row.id+' guided example',path:ongoing.example!.path,
    reason:'Explain your next step before comparing it with the worked solution.'}
  const openPair=book.connected.filter(q=>q.checked===1).sort((a,b)=>b.at-a.at)[0]
  if(openPair){
    const i=openPair.items.findIndex(q=>!q.tried)
    return {action:'Try problem '+(i+1),path:openPair.path+'#problem-'+(i+1),
      reason:openPair.row.title+' · Try the other question about this machine, then compare your models.'}
  }
  const inProgress=book.rows.flatMap(r=>[
    ...(r.lab?[labStep(r)].filter((e):e is NonNullable<typeof e>=>!!e):[]),
    ...(r.pair?.pending?[{...r.pair.pending,action:'Continue the two-part problem',reason:r.pair.title+' · Reopen the case where you left it.'}]:[])
  ]).sort((a,b)=>b.at-a.at)[0]
  const latest=latestSet(book)
  if(inProgress&&(!latest||inProgress.at>=latest.set.at)){
    return {action:inProgress.action,reason:inProgress.reason,path:inProgress.path}
  }
  const unfinished=latest&&latest.set.tried<latest.set.total?latest:undefined
  if(unfinished){
    const next=unfinished.set.items.find(q=>!q.tried)!
    return {action:'Open week '+unfinished.row.id+', problem '+next.number,path:next.path,
      reason:next.usedHelp?'Try the steps on paper. Your first check will retain the earlier help.':'Try the next problem before opening the hint or solution.'}
  }
  if(latest){
    const following=book.rows.slice(book.rows.indexOf(latest)+1).find(r=>r.set.tried<r.set.total)
    if(following){
      const first=following.set.items.find(q=>!q.tried)!
      return following.set.tried?{action:'Continue week '+following.row.id,path:first.path,
        reason:'You last checked the full set for week '+latest.row.id+'. Pick up the next unfinished set here.'}:
        {action:'Read week '+following.row.id,path:following.path,
        reason:'You checked every problem in week '+latest.row.id+'. '+following.row.question}
    }
    const gap=book.rows.find(r=>r.set.tried<r.set.total)
    if(gap){
      return {action:'Revisit week '+gap.row.id,path:gap.set.items.find(q=>!q.tried)!.path,
        reason:'You reached the end of the weekly sets. Try an earlier unanswered question to check the ground you skipped.'}
    }
  }
  const start=book.rows.find(r=>!r.set.tried)
  if(start)return {action:'Read week '+start.row.id,path:start.path,
    reason:book.set.tried?'Work through the next set of examples. Sketch the system and write the units first.':start.row.question}
  const remaining=finishWeek(book)
  if(remaining?.items.length)return remaining.items[0]
  const formula=book.rows.find(r=>r.formula&&!r.formula.submitted)
  if(formula?.formula)return {action:'Derive a formula for week '+formula.row.id,path:formula.formula.path,reason:formula.formula.title}
  const missing=book.rows.find(r=>r.lab&&!r.lab.questions.tried)?.lab
  if(missing)return {action:'Open the investigation',path:missing.path,reason:missing.title}
  const pending=book.rows.find(r=>r.pair&&r.pair.checked<2)?.pair
  if(pending)return {action:'Open the two-part problem',path:pending.path,reason:pending.title}
  return {action:'Review course exams',path:href(book.c.id)+'#exams',
    reason:'Look for a question you can now solve from memory. Recheck the original units and assumptions.'}
}

export function assignmentLabel(r:WeeklyRecord['report']){
  const status=r.revised?'Revised draft':r.started?'Work saved':r.seen?'Review opened':'No draft saved'
  if(r.revisit)return status+' · '+quantity(r.revisit,'point')+' to revisit'
  if(r.checked)return status+' · '+r.checked+' of '+r.total+' points self-checked'
  return status
}
export function problemLabel(item:WeeklyRecord['set']['items'][number]){
  const label=item.outcome==='met'?'Correct without help':item.outcome==='guided'?'With help':
    item.outcome==='miss'?'Incorrect without help':item.usedHelp?'Help opened':item.editing?'Draft':'Untried'
  return label+(item.tried&&item.editing?' · Unchecked edit':'')
}
export function description(record:CourseRecord,next=nextStep(record)){
  const {c,set,rows,checks}=record
  const lines=[
    'Mechanical Mastery · Term '+c.term,c.title,'',
    'Weekly problems · '+set.tried+' of '+set.total+' checked',
    'First try · '+set.first+' correct without help, '+set.missed+' missed without help, '+set.guided+' with help.',
    'Guided examples · '+quantity(record.decisions,'decision')+' tried, '+record.passedOver+' skipped. Separate from the problem sets.',
    'Formula problems · '+record.derived+' of '+record.formulae+' tried, '+record.derivedFirst+' correct on the first check without help.',
    'Writing · '+record.written+' assignments started, '+record.revised+' changed after review, '+record.flagged+' points flagged.',
    'Recall · '+record.returned+' answered, '+record.skipped+' skipped, '+record.ready+' ready.',
    'Prerequisites · '+checks.filter(r=>r.tried).length+' of '+checks.length+' answered, '+checks.filter(r=>r.skipped).length+' skipped.',
    entryPath(c.id),'','Next · '+next.action,next.path.includes('?paper=')?href(c.id)+'#exams':next.path,next.reason,'',
    'Count each problem once. A correction leaves the original outcome intact. Written work is self-assessed.'
  ]
  for(const r of rows){
    lines.push('','Week '+r.row.id+' · '+r.row.title,r.path)
    if(r.formula)lines.push('  Formula · '+r.formula.label+(r.formula.corrected?' · Corrected':'')+
      (r.formula.editing&&r.formula.submitted?' · Edited since check':''),r.formula.path)
    if(r.example&&r.example.at>=0)lines.push('  Guided example · '+r.example.tried+' tried, '+r.example.skipped+' skipped',r.example.path)
    for(const item of r.set.items)lines.push('  Problem '+item.number+' · '+problemLabel(item))
    lines.push('  Assignment · '+assignmentLabel(r.report))
    if(r.lab){
      lines.push('  Investigation · '+r.lab.title,r.lab.path)
      for(const item of r.lab.questions.items)lines.push('  Problem '+item.number+' · '+problemLabel(item))
      lines.push(r.lab.report?'  Report started':'  No report saved')
    }
    for(const l of r.links)lines.push('  Across courses · '+l.row.title,l.path,
      '  '+l.checked+' of 2 checked · '+l.first+' correct on the first try without help'+(l.editing?' · Unchecked edit':''))
    if(r.pair)lines.push('  Extended problem · '+r.pair.checked+' of 2 parts checked, '+r.pair.first+' right without help on the first check.',r.pair.path)
  }
  lines.push('','Exams · '+record.active.length+' open, '+record.finished.length+' submitted',href(c.id)+'#exams',
    'This is a personal study record. It carries no academic credit.')
  return lines.join('\n')
}
