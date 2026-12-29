import {resume} from '../paper'
import {reviewPath} from '../recall/record'
import {entryPath} from '../entry/record'
import {href} from '../catalog'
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
  formula:'Formula problems'
}
export type Group=keyof typeof groups
export function groupFor(row:WeeklyRecord,key:Group){
  switch(key){
    case 'all':return true
    case 'unfinished':return row.set.tried<row.set.total
    case 'linked':return row.links.length>0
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
export function nextStep(book:CourseRecord){
  const paper=book.active[0]
  if(paper)return {action:'Resume '+paperName(paper.form),path:resume(paper),
    reason:paper.deadline?'The timer continues while you are away. If time has elapsed, open the submitted report.':'You have an open paper. Finish it when you can set aside time to check your work.'}
  if(book.ready)return {action:'Practice from memory',path:reviewPath(book.c.id),
    reason:quantity(book.ready,'question')+(book.ready===1?' is':' are')+' ready for this subject. Try one before reopening the lesson.'}
  for(const row of book.rows){
    for(const group of [row.set,row.lab?.questions]){
      const edit=group?.items.find(q=>q.editing)
      if(edit)return {action:'Open week '+row.row.id+(group===row.set?'':' investigation')+', problem '+edit.number,
        path:edit.path,reason:'You have an unchecked change. Compare it with the question before submitting it.'}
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
    ...(r.lab?.pending?[{...r.lab.pending,action:'Continue the forecast',reason:r.lab.title+' · Check your prediction before revealing the next measurements.'}]:[]),
    ...(r.pair?.pending?[{...r.pair.pending,action:'Continue the two-part problem',reason:r.pair.title+' · Reopen the case where you left it.'}]:[])
  ]).sort((a,b)=>b.at-a.at)[0]
  const latest=book.rows.filter(r=>r.set.tried>0).sort((a,b)=>b.set.at-a.set.at||b.row.id.localeCompare(a.row.id))[0]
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
export function description(record:CourseRecord){
  const {c,set,rows,checks}=record
  const next=nextStep(record)
  const lines=[
    'Mechanical Mastery · Term '+c.term,c.title,'',
    'Weekly problems · '+set.tried+' of '+set.total+' checked',
    'First try · '+set.first+' correct without help, '+set.missed+' missed without help, '+set.guided+' with help.',
    'Guided examples · '+quantity(record.decisions,'decision')+' tried, '+record.passedOver+' skipped. Separate from the problem sets.',
    'Formula problems · '+record.derived+' of '+record.formulae+' tried, '+record.derivedFirst+' correct on the first check without help.',
    'Writing · '+record.written+' assignments started, '+record.revised+' changed after review, '+record.flagged+' points flagged.',
    'Recall · '+record.returned+' answered, '+record.skipped+' skipped, '+record.ready+' ready.',
    'Prerequisites · '+checks.filter(r=>r.tried).length+' of '+checks.length+' answered, '+checks.filter(r=>r.skipped).length+' skipped.',
    entryPath(c.id),'','Next · '+next.action,next.path,next.reason,'',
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
