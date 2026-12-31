import {TermLaunch} from './termReview/Launch'
import {ArrowLeft,ArrowRight} from 'lucide-react'
import {Tag,Back} from '../ui/base'
import {Link,go} from '../core/route'
import {useVault} from '../core/vault'
import {terms,weeksInTerm,weekId,openingWeeks} from './catalog'
import {problemKey,workbookKey} from './mark'
import {practiceWork} from './first'
import {entryPath} from './entry/record'
import {isDesign,fromLesson} from './project/brief'
import {caseUrl} from './cases/record'
import {labUrl} from './labs/record'
import {history} from './desk'
import {editionNote,examLink,resume} from './paper'
import {papers} from './papers'
import {termUrl,blocks,progress} from './term'
import {WeekQuestion,WeekPrint} from './timetable/Question'
import {recordPath} from './record/path'
import {planPath} from './advising/path'

// A query change mounts a new timetable. Keep the keyboard on the picker
// that changed, unless the reader has already moved to another control.
function choose(field:HTMLSelectElement,term:number,week:number){
  const path=termUrl(term,week)
  const id=field.id
  const restore=document.activeElement===field
  go(path)
  if(restore)requestAnimationFrame(()=>{
    if(location.pathname+location.search+location.hash!==path)return
    if(document.activeElement!==document.body&&document.activeElement!==document.getElementById('content'))return
    document.getElementById(id)?.focus()
  })
}

export function TermPlan({term,week}:{term:number,week:number}){
  const db=useVault()
  const {active,finished}=history()
  const rows=blocks(term,week).map(row=>{
    const w=row.unit
    const entered=w?w.problems.map((_,i)=>practiceWork(db,problemKey(w,i))):[]
    const notes=!!w&&!!db.get<string>(workbookKey(w.course,w.id,'notes'))?.trim()
    return {...row,...progress(entered),notes}
  })
  const open=rows.filter(r=>r.unit)
  const total=open.reduce((n,r)=>n+r.unit!.problems.length,0)
  const tried=open.reduce((n,r)=>n+r.attempted,0)
  const anyExams=rows.some(r=>r.exams.length)
  return <div className="page flow degree timetable">
    <header className="stack">
      <Back href="/courses">All courses</Back>
      <Tag>Term {term} / {terms[term-1]}</Tag>
      <div className="plan-heading">
      <h1>Week <em>{weekId(week-1)}</em></h1>
      <div className="plan-controls">
        <label className="field">Term
          <select id="plan-term" value={term} onChange={e=>choose(e.currentTarget,Number(e.target.value),week)}>
            {terms.map((label,i)=><option value={i+1} key={label}>{i+1} · {label}</option>)}
          </select>
        </label>
        <label className="field">Week
          <select id="plan-week" value={week} onChange={e=>choose(e.currentTarget,term,Number(e.target.value))}>
            {Array.from({length:weeksInTerm},(_,i)=><option value={i+1} key={i}>Week {i+1}</option>)}
          </select>
        </label>
      </div>
      </div>
      <div className="plan-actions">
        <p role="status">{open.length} of {rows.length} subjects open this week{total?' · '+tried+' of '+total+' problems tried':''}</p>
        <WeekPrint term={term} week={week} rows={rows}/>
      </div>
    </header>
    <div className="degree-spread">
      <aside className="head-rule stack">
        <h2>Study plan</h2>
        <p>Sketch a model before reading each solution. Try the problems on your own, then use the assignment to explain your decisions.</p>
        {anyExams&&<p>When you finish this week, choose {week===7?'Midterm':'Final'} A or B in any subject that offers it. Save the other paper for a second attempt after review.</p>}
        <p className="caption">Bookmark this week to return to the same subjects. Problem counts use your checked answers. You assess the written work yourself.</p>
        <WeekQuestion term={term} week={week}/>
      </aside>
      <div className="flow" id="week-lessons">
        {rows.map(({course,unit,path,exams,study,extended,notes,next,revise,attempted,first})=>
          <section key={course.id} className="stack-tight head-rule" aria-label={course.title}>
            <span className="mini">{course.title}</span>
            {unit&&path?<><h2><Link href={path}>{unit.title}</Link></h2>
              <p>{unit.question}</p>
              <small>{attempted} of {unit.problems.length} tried · {first} correct on the first try without help</small>
              <div className="actions">
                {week===1&&<Link href={entryPath(course.id)}>Check prerequisites</Link>}
                {next>=0?<Link href={path+'#problem-'+(next+1)}>Try problem {next+1}</Link>:<Link href={path+'#problems'}>Problem set</Link>}
                {revise>=0&&<Link href={path+'#problem-'+(revise+1)}>Revisit problem {revise+1}</Link>}
                <Link href={path+'#assignment'}>{notes?'Continue assignment':'Assignment'}</Link>
                <Link href={recordPath(course.id)}>Course record</Link>
                <Link href={planPath(course.id,unit.id)}>Plan week {unit.id}</Link>
              </div>
              {isDesign(course.id)&&<Link href={fromLesson(course.id,unit.id)}>Senior design notebook</Link>}
              {study&&<Link href={labUrl(study)}>Investigation · {study.title}</Link>}
              {extended&&<Link href={caseUrl(extended)}>Extended problem · {extended.title}</Link>}
              {!!exams.length&&<div className="actions">
                {exams.map(p=>{
                  const same=(s:{course:string,form:string})=>s.course===p.course&&s.form===p.id
                  const run=active.find(same)
                  const past=finished.filter(same).sort((a,b)=>b.finished-a.finished)[0]
                  const title=(week===7?'Midterm ':'Final ')+p.id.slice(-1).toUpperCase()
                  return <Link key={p.id} href={run||past?resume(run??past):examLink(course.id,p.id)}>
                    {run?'Resume ':past?'Review ':''}{title}{(run||past)&&editionNote(papers,run??past)}
                  </Link>
                })}
              </div>}
            </>:<p className="caption">{openingWeeks[course.id]?.[week-1]??course.question} · In preparation</p>}
          </section>)}
      </div>
    </div>
    {week===weeksInTerm&&<div className="head-rule"><TermLaunch term={term}/></div>}
    <nav className="actions head-rule" aria-label="Change study week">
      {week>1&&<Link href={termUrl(term,week-1)}><ArrowLeft size={16}/> Previous week</Link>}
      {week<weeksInTerm?<Link href={termUrl(term,week+1)}>Next week <ArrowRight size={16}/></Link>
        :term<terms.length&&<Link href={termUrl(term+1,1)}>Begin term {term+1} <ArrowRight size={16}/></Link>}
      <Link href="/courses#sequence">All eight terms</Link>
    </nav>
  </div>
}
