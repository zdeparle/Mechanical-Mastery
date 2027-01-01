import {useState} from 'react'
import {ArrowUpRight,ChevronDown,Download} from 'lucide-react'
import {Link,go} from '../../core/route'
import {FieldLink} from '../field/Launch'
import {TermLaunch} from '../termReview/Launch'
import {useAdvice} from '../advising/useAdvice'
import {planPath} from '../advising/path'
import type {Action as Advice,Finding,ReturnMark} from '../advising/findings'
import {Action,Back,Fold,Tag} from '../../ui/base'
import {courses,href,terms,type Course} from '../catalog'
import {entryPath} from '../entry/record'
import {editionNote,resume} from '../paper'
import {papers} from '../papers'
import {reviews} from '../reviews'
import {sheetPath} from '../review/plan'
import {reviewPath} from '../recall/record'
import {termUrl} from '../term'
import {recordPath,courseAt,type CourseRecord,type WeeklyRecord,type QuestionTallies} from './track'
import {description,groups,groupFor,assignmentLabel,problemLabel,quantity,paperName,type Group} from './plan'
import './record.css'

function SelectCourse({c}:{c:Course}){
  const [term,choose]=useState(c.term)
  const [subject,select]=useState(c.id)
  const list=courses.filter(a=>a.term===term)
  return <form className="record-pick" aria-label="Choose a course" onSubmit={e=>{e.preventDefault();go(recordPath(subject))}}>
    <label className="field">Term
      <select value={term} onChange={e=>{
        const n=Number(e.target.value)
        choose(n)
        select(courseAt(n,c.id).id)
      }}>
        {terms.map((text,i)=><option value={i+1} key={text}>{i+1} · {text}</option>)}
      </select>
    </label>
    <label className="field">Subject
      <select value={subject} onChange={e=>select(e.target.value)}>
        {list.map(row=><option key={row.id} value={row.id}>{row.title}</option>)}
      </select>
    </label>
    <button type="submit" className="secondary" disabled={c.id===subject}>View record</button>
  </form>
}

function StudyActions({record:r,next,loading}:{record:CourseRecord,next:Advice,loading:boolean}){
  const {c,checks}=r
  function download(){
    const url=URL.createObjectURL(new Blob([description(r,next)],{type:'text/plain;charset=utf-8'}))
    const link=document.createElement('a')
    link.download='study-record-'+c.id+'.txt'
    link.href=url
    link.click()
    window.setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  return <aside id="record-detail" className="stack record-actions" aria-label="Course details">
    <section className="head-rule stack-tight">
      <h3>First attempts</h3>
      <p>Each weekly problem counts once. A correction keeps the first result on record.</p>
      <dl className="record-split">
        <div><dt>Correct without help</dt><dd>{r.set.first}</dd></div>
        <div><dt>Missed without help</dt><dd>{r.set.missed}</dd></div>
        <div><dt>With help</dt><dd>{r.set.guided}</dd></div>
      </dl>
      <small>{r.set.revealed>0&&<>{quantity(r.set.revealed,'more problem')} with help opened before a first check. </>}
      {r.set.earlier>0&&<>{quantity(r.set.earlier,'earlier record')} kept separately. </>}
      Looking at a solution alone never counts as an attempt.</small>
      {!!r.formulae&&<small>Formula problems · {r.derived} of {r.formulae} tried · {r.derivedFirst} correct without help on the first check. Tracked separately.</small>}
      {r.decisions+r.passedOver>0&&<small>Guided examples · {quantity(r.decisions,'decision')} tried · {r.passedOver} skipped. These stay separate from problem sets.</small>}
    </section>
    <Fold title="Prerequisites and review">
      <div className="stack-tight">
        <Link href={entryPath(c.id)}>Prerequisite check</Link>
        <small>{checks.filter(f=>f.tried).length} of {checks.length} tried · {checks.filter(f=>f.skipped).length} skipped · {checks.filter(f=>f.follow).length} follow-ups tried</small>
        <Link href={reviewPath(c.id)}>Practice from memory</Link>
        <small>{r.ready} ready · {r.returned} answered · {r.skipped} skipped</small>
      </div>
    </Fold>
    {r.connected.length>0&&<Fold title="Across courses">
      <div className="stack-tight">
        <p>{r.connected.reduce((n,q)=>n+q.checked,0)} of {r.connected.length*2} questions checked. Each pair connects an earlier course to a problem here.</p>
        <Link href={href(c.id)+'#connections'}>See paired problems</Link>
      </div>
    </Fold>}
    <Fold title="Lab and design work">
      <div className="stack-tight">
        <p>Investigations · {r.lab.tried} of {r.lab.total} problems checked. You got {r.lab.first} right without help on your first try.</p>
        <p>Reports · {r.reports} of {r.labs} started</p>
        <p>Extended problems · {r.checked} of {r.parts} parts checked</p>
        <Link href={href(c.id)+'#investigations'}>See investigations</Link>
        <Link href={href(c.id)+'#extended'}>See extended problems</Link>
      </div>
    </Fold>
    <section className="head-rule stack-tight">
      <h3>Exam papers</h3>
      <small>{r.active.length} open · {r.finished.length} submitted</small>
      {r.active.map(s=><Link href={resume(s)} key={s.id}>Resume {paperName(s.form)} · {new Date(s.started).toLocaleDateString()}{editionNote(papers,s)}</Link>)}
      {r.finished.slice(0,2).map(s=><Link key={s.id} href={resume(s)}>Review {paperName(s.form)} · {new Date(s.finished).toLocaleDateString()}{editionNote(papers,s)}</Link>)}
      <Link href={href(c.id)+'#exams'}>All papers and results</Link>
    </section>
    <section className="head-rule stack-tight">
      <button type="button" className="link" disabled={loading} onClick={download}><Download size={17}/>Download study record</button>
      <small>The text file includes all weeks and your progress. Your written answers and personal notes stay out of this file.</small>
    </section>
  </aside>
}

function Questions({set}:{set:QuestionTallies}){
  return <ol className="record-problems">
    {set.items.map(q=><li key={q.path}>
      <Link href={q.path}>
        <span>Problem {q.number}</span>
        <small>{problemLabel(q)}{q.older>0?' · Earlier work saved':''}</small>
        <ArrowUpRight size={16} aria-hidden/>
      </Link>
    </li>)}
  </ol>
}

function Week({week:w,signals,marks}:{week:WeeklyRecord,signals:Finding[],marks?:ReturnMark}){
  const {row,report,lab,pair,set}=w
  // Give the formula one destination, with any advice beside its original result.
  const formulaNote=signals.find(s=>s.source==='formula'&&s.path===w.formula?.path)
  const remaining=signals.filter(s=>s!==formulaNote)
  return <details className="record-row">
    <summary>
      <span className="record-id">{row.id}</span>
      <span className="record-title"><strong>{row.title}</strong>
        <small>{lab?'Investigation':''}{lab&&pair?' · ':''}{pair?'Extended problem':''}</small>
      </span>
      <span className="record-fraction"><span className="record-only">Problems checked </span>{set.tried} / {set.total}</span>
      <small className="record-written">{assignmentLabel(report)}</small>
      <ChevronDown aria-hidden size={17}/>
    </summary>
    <div className="record-open stack">
      <div className="stack-tight">
        <h3><Link href={w.path}>Week {row.id} lesson</Link></h3>
        <p>{row.question}</p>
        {w.formula&&<div>
          <Link href={w.formula.path}>Derive a formula · {w.formula.title}</Link>
          <small> · {w.formula.label}{w.formula.editing&&w.formula.submitted?' · Edited since check':''}
            {w.formula.corrected?' · Corrected':''}</small>
          {formulaNote&&<p>{formulaNote.reason}</p>}
        </div>}
        {w.example&&<div>
          <Link href={w.example.path}>Guided example</Link>
          {w.example.at>=0&&<small> · {w.example.tried} tried · {w.example.skipped} skipped{w.example.pending?' · Draft saved':''}</small>}
        </div>}
        <Link href={termUrl(courses.find(c=>c.id===row.course)!.term,Number(row.id))}>See this week across subjects</Link>
      </div>
      {(remaining.length>0||w.memory.length>0)&&<div className="stack-tight">
        <h4>Review</h4>
        {remaining.map(item=><div className="stack-tight" key={item.key}>
          <strong>{item.label}</strong>
          <p>{item.reason}</p>
          <Link href={item.path}>{item.action}</Link>
        </div>)}
        {marks&&!signals.some(s=>s.source==='recall')&&<p>{marks.objective}</p>}
        {w.memory.map(m=>{
          const note=m.skipped?'Skipped':m.answered?m.helped?'Answered with help':'Answered':m.opened?'In progress':m.ready?'Ready':'Scheduled'
          const label=(m.part==='a'?'First return':'Second return')+' · '+(marks?.[m.part]??note)+(m.early?' · Opened early':'')
          return m.path?<Link href={m.path} key={m.part}>{label}</Link>:<Link key={m.part} href={reviewPath(row.course)}>{label}</Link>
        })}
      </div>}
      <div className="stack-tight">
        <h4>Problem set</h4>
        <small>Results describe your first check. Follow a problem link to review a correction.</small>
        <Questions set={set}/>
      </div>
      <div className="stack-tight">
        <h4><Link href={report.path}>Take-home assignment</Link></h4>
        <p>{assignmentLabel(report)}</p>
        {report.available&&report.seen&&<small>{report.shown} marked as shown · {report.revisit} to revisit · {report.unread} unchecked</small>}
        {report.commented&&<small>Your critique of the sample is saved.</small>}
        {!report.seen&&<small>Write your reasoning before you open the review. You can compare it with later drafts.</small>}
      </div>
      {lab&&<div className="stack-tight">
        <h4>Investigation</h4>
        <Link href={lab.path}>{lab.title}</Link>
        <small>{lab.report?'Report started':'No report saved'}{lab.released>0?' · '+quantity(lab.forecasts,'forecast')+' saved before '+quantity(lab.released,'reveal'):''}</small>
        <Questions set={lab.questions}/>
      </div>}
      {w.links.map(l=><div key={l.path} className="stack-tight">
        <h4>Across courses</h4>
        <Link href={l.path}>{l.row.title}</Link>
        {l.items.map((q,i)=><Link key={i} href={l.path+'#problem-'+(i+1)}>
          Problem {i+1} · {q.first==='met'?'Correct without help':q.first==='miss'?'Missed on first try':q.first==='guided'?'Checked with help':q.guided?'Help opened':'No check yet'}{q.editing?' · Unchecked edit':''}
        </Link>)}
        {l.older.map((v,i)=><Link href={v.path} key={v.path}>Earlier work · {v.row.title}{l.older.length>1?' · Copy '+(i+1):''}</Link>)}
      </div>)}
      {pair&&<div className="stack-tight">
        <h4>Extended problem</h4>
        <Link href={pair.path}>{pair.title}</Link>
        <small>{pair.checked} of 2 parts checked · {pair.first} fully correct without help on the first check</small>
      </div>}
    </div>
  </details>
}

function WeeklyList({record:r,signals,marks}:{record:CourseRecord,signals:Finding[],marks:Record<string,ReturnMark>}){
  const [group,set]=useState<Group>('all')
  const visible=r.rows.filter(w=>groupFor(w,group))
  return <section className="head-rule stack" aria-labelledby="weekly-title">
    <div className="record-list-heading"><h2 id="weekly-title">Week by week</h2>
      <label className="field">Filter weeks
        <select value={group} onChange={e=>set(e.target.value as Group)}>
          {Object.entries(groups).map(([value,name])=><option value={value} key={value}>{name}</option>)}
        </select>
      </label>
    </div>
    <p className="caption" role="status">{quantity(visible.length,'week')} shown. {group==='first'?'Later corrections keep the original result.':group==='writing'?'These are points you marked “Needs revision” or “Unsure”.':'Open a week to see your first attempts and go back to the work.'}</p>
    {visible.length?<div>
      <div className="record-legend" aria-hidden="true">
        <span>Week</span><span>Lesson</span><span>Checked</span><span>Written work</span>
      </div>
      {visible.map(w=><Week key={w.row.id} week={w} marks={marks[w.row.id]} signals={signals.filter(s=>s.week===w.row.id)}/>)}
    </div>:<div className="stack-tight">
      <p>No weeks match this selection.</p>
      <button className="link" onClick={()=>set('all')}>Show all weeks</button>
    </div>}
  </section>
}

export default function Record({course:c}:{course:Course}){
  const {book:r,selection,loading}=useAdvice(c)
  const next=selection.primary
  const [changing,change]=useState(false)
  return <article className="page degree flow study-record">
    <header className="stack">
      <div className="between">
        <Back href={href(c.id)}>Course syllabus</Back>
        <button type="button" className="link" aria-expanded={changing} aria-controls="pick-course" onClick={()=>change(!changing)}>
          {changing?'Cancel':'Change course'}<ChevronDown size={17} aria-hidden/>
        </button>
      </div>
      <Tag>Course record / Term {c.term}</Tag>
      <h1>{c.title}</h1>
      <div hidden={!changing} id="pick-course">{changing&&<SelectCourse key={c.id} c={c}/>}</div>
    </header>
    <dl className="record-totals">
      <div><dt>Weekly problems checked</dt><dd>{r.set.tried} <small>of {r.set.total}</small></dd></div>
      <div><dt>Assignments started</dt><dd>{r.written} <small>of {r.rows.length}</small></dd></div>
      <div><dt>Reports started</dt><dd>{r.reports} <small>of {r.labs}</small></dd></div>
      <div><dt>Practice questions ready</dt><dd>{r.ready}</dd></div>
    </dl>
    <div className="degree-spread">
      <section className="head-rule stack-tight record-next">
        <h2>Up next</h2>
        {loading?<p role="status">Checking saved work…</p>:<>
        {selection.signal&&<strong>{selection.signal.label}</strong>}
        <p>{next.reason}</p>
        <Action href={next.path}>{next.action}</Action>
        </>}
        <Link href={planPath(c.id)}>See study plan</Link>
        {selection.finish&&<Link href={planPath(c.id,selection.finish.week)+'#finish-week'}>Finish week {selection.finish.week}</Link>}
        {selection.methods.length>0&&<Link href={planPath(c.id)+'#applications'}>{selection.methods.some(m=>m.reviewDue)?'Review due · ':''}Apply the method</Link>}
        <a className="link more-evidence" href="#record-detail">First attempts and exam papers</a>
      </section>
      <WeeklyList key={c.id} record={r} signals={selection.unresolved} marks={selection.returns}/>
      <StudyActions record={r} next={next} loading={loading}/>
    </div>
    <div className="head-rule"><TermLaunch term={c.term} compact/></div>
    <nav className="actions head-rule" aria-label="Other study options">
      <FieldLink course={c.id} compact/>
      <Link href="/courses">All courses</Link>
      <Link href={termUrl(c.term,1)}>Term {c.term} timetable</Link>
      <Link href={reviewPath(c.id)}>Practice from memory</Link>
      {reviews.some(sheet=>sheet.course===c.id)&&<Link href={sheetPath(c.id)}>Study sheet</Link>}
    </nav>
  </article>
}
