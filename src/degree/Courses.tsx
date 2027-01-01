import {lazy,Suspense,useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react'
import {ArrowRight,ArrowUpRight} from 'lucide-react'
import {Back,Tag,Action,Loader} from '../ui/base'
import {useVault} from '../core/vault'
import {Link,useRoute} from '../core/route'
import {bookPlan,checkAt} from './books/library'
import {Opening,Spine} from './books/Opening'
import {BookPlan} from './books/Seminar'
import {BookFinder} from './books/BookFinder'
import {findStudy} from './discovery'
import {courses,findCourse,href,weekId,terms,openingWeeks,weeksInTerm,type Course} from './catalog'
import {problemKey,workbookKey,type WeekEntry} from './mark'
import {practiceWork} from './first'
import {weeks} from './editions'
import {investigations} from './investigations'
import {scanner,isDesign,fromLesson,assemblyPath,assemblyTitle} from './project/brief'
import {readiness} from './readiness'
import {entryPath} from './entry/record'
import {extended} from './extended'
import {caseProgress,caseUrl} from './cases/record'
import {labUrl} from './labs/record'
import {Connections} from './connections/Links'
import {pairedProblems} from './connections/pairs'
import {papers} from './papers'
import {editionNote,examLink,resume} from './paper'
import {history} from './desk'
import {shortDate} from '../core/route'
import {StudyRecord} from './StudyRecord'
import {reviews} from './reviews'
import {sheetPath} from './review/plan'
import {recordPath,recentSubject} from './record/path'
import {chosenWeek,planPath} from './advising/path'
import {readTerm,termUrl} from './term'
import {termReviews} from './termReview'
import {fieldNotes} from './field'
import {FieldLink} from './field/Launch'
import {PaperSet} from './PaperSet'
import {TermLaunch} from './termReview/Launch'
import {derivations,deriveAt} from './derivations'
import {formulaPath} from './algebra/record'
import './course.css'
import './books/volumes.css'
import './connections/pair.css'

import {recallPath} from './recall/record'
const FieldNotes=lazy(()=>import('./field/FieldNotes'))
const TermDesign=lazy(()=>import('./termReview/DesignPage'))
const Recall=lazy(()=>import('./recall/Recall'))
const StudySheet=lazy(()=>import('./review/Review'))
const RecordPage=lazy(()=>import('./record/Record'))
const StudyPlan=lazy(()=>import('./advising/StudyPlan'))
const Notebook=lazy(()=>import('./project/Notebook'))
const Drive=lazy(()=>import('./project/assembly/Drive'))
const TermPlan=lazy(()=>import('./TermPlan').then(m=>({default:m.TermPlan})))
const PairReader=lazy(()=>import('./connections/PairReader'))
const Readiness=lazy(()=>import('./entry/Readiness'))
const Extended=lazy(()=>import('./cases/Extended'))
const Investigation=lazy(()=>import('./labs/Investigation'))
const Exam=lazy(()=>import('./Exam'))
function CoursePapers({course}:{course?:string}){
  useVault()
  const order=['mid-a','mid-b','final-a','final-b']
  const tests=courses.filter(c=>!course||c.id===course).flatMap(c=>
    papers.filter(r=>r.current&&r.course===c.id).sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id)))
  const records=history(course)
  const assessed=courses.filter(c=>tests.some(t=>t.course===c.id))
  const [picked,pick]=useState(records.active[0]?.course??records.finished[0]?.course??assessed[0]?.id)
  const current=course??picked
  const visible=tests.filter(t=>t.course===current)
  if(!tests.length)return null
  return <section id="exams" className="stack head-rule">
    <h2>{course?'Assessments':'Course exams'}</h2>
    <p>Use a midterm after week 7 and a cumulative final after week 14. A and B have different questions. Either form can be taken without a timer.</p>
    {records.active.length>0&&<div className="inkline stack-tight">
      <h3>Open papers</h3>
      {records.active.map(p=><Link href={resume(p)} key={p.id}>
        Resume {tests.find(t=>t.id===p.form&&t.course===p.course)?.title} · {p.rows.filter(r=>r.entry.trim()).length} answered{editionNote(papers,p)}
      </Link>)}
    </div>}
    {!course&&<div className="paper-choose">
      <label className="field">Exam subject
        <select value={current} onChange={e=>pick(e.target.value)}>{assessed.map(c=>
          <option key={c.id} value={c.id}>Term {c.term} · {c.title}</option>)}</select>
      </label>
      <Link href={href(current)}>View syllabus</Link>
      <small role="status">{visible.length} forms for {findCourse(current)?.title}. Exams are available in {assessed.length} subjects.</small>
    </div>}
    <div>{visible.map(pub=><Link key={pub.course+pub.id} className="ruled-row" href={examLink(pub.course,pub.id)}>
      <span>{pub.title}<small>{pub.length} questions · {pub.minutes} minutes suggested</small></span>
      <ArrowRight size={18}/>
    </Link>)}</div>
    {records.finished.length>0&&<div className="stack-tight">
      <h3>Submitted papers</h3>
      {records.finished.map(p=><Link href={resume(p)} key={p.id}>
        {tests.find(t=>t.id===p.form&&t.course===p.course)?.title} · {shortDate(p.finished)} · {p.deadline?'Timed':'Untimed'}{editionNote(papers,p)}
      </Link>)}
    </div>}
    <p className="caption">Use your results to plan a review. Course papers and workshop quizzes have separate records.</p>
  </section>
}

const listed=(id:string)=>weeks.filter(row=>row.course===id)
const available=(id:string)=>listed(id).length
const label=(n:number)=>n===0?'Planned':n===weeksInTerm?n+' weeks':n===1?'Week 1 open':'Weeks 1–'+n+' open'

function Revision({row}:{row:WeekEntry}){
  const db=useVault()
  const count=row.problems.filter((_,i)=>practiceWork(db,problemKey(row,i))?.tries).length
  const notes=db.get<string>(workbookKey(row.course,row.id,'notes'))
  return <small>{count?count+' of '+row.problems.length+' problems tried':row.problems.length+' problems'} · {notes?.trim()?'Assignment started':'Take-home assignment'}</small>
}
function CaseList({course}:{course?:string}){
  const subjects=courses.filter(c=>(!course||course===c.id)&&investigations.some(r=>r.course===c.id))
  const [selected,select]=useState(subjects[0]?.id)
  const visible=investigations.filter(r=>r.course===(course??selected))
  if(!visible.length)return null
  return <section id="investigations" className="head-rule stack">
    <h2>Data investigations</h2>
    <p>Make a prediction, analyze a set of synthetic observations and defend a decision. Download the data or fit a line here. Your report is self-assessed.</p>
    {!course&&<div className="paper-choose">
      <label className="field">Investigation subject
        <select value={selected} onChange={e=>select(e.target.value)}>
          {subjects.map(c=><option key={c.id} value={c.id}>Term {c.term} · {c.title}</option>)}
        </select>
      </label>
      <small role="status">{visible.length} investigations in {findCourse(selected)?.title} · {investigations.length} across {subjects.length} subjects</small>
    </div>}
    <div>{visible.map(r=><Link key={r.course+r.week} className="ruled-row" href={labUrl(r)}>
      <span>{r.title}<small>Week {r.week} · {r.rows} observations · {r.tasks} problems</small></span>
      <ArrowRight size={18} aria-hidden/>
    </Link>)}</div>
  </section>
}
function ExtendedList({course}:{course?:string}){
  const subjects=courses.filter(c=>(!course||course===c.id)&&extended.some(r=>r.course===c.id))
  const [selected,select]=useState(subjects[0]?.id)
  const db=useVault()
  const visible=extended.filter(r=>r.course===(course??selected))
  if(!visible.length)return null
  return <section id="extended" className="head-rule stack">
    <h2>Extended problems</h2>
    <p>After weeks 7 and 14, tackle a problem that draws on several lessons. Check a complete solution, then find out which parts of your argument survive a change of conditions.</p>
    {!course&&<div className="paper-choose">
      <label className="field">Extended problem subject
        <select value={selected} onChange={e=>select(e.target.value)}>
          {subjects.map(c=><option key={c.id} value={c.id}>Term {c.term} · {c.title}</option>)}
        </select>
      </label>
      <small role="status">{visible.length} problems in {findCourse(selected)?.title} · {extended.length} across {subjects.length} subjects</small>
    </div>}
    <div>{visible.map(r=>{
      const checks=caseProgress(db,r).stages.filter(s=>s.checked)
      return <Link key={r.course+r.week} className="ruled-row" href={caseUrl(r)}>
        <span>{r.title}<small>Week {r.week} · {r.main+r.transfer} questions · {checks.length?checks.length+' of 2 parts checked':'Two written arguments'}</small></span>
        <ArrowRight size={18} aria-hidden/>
      </Link>
    })}</div>
  </section>
}
function Outline({course:c}:{course:Course}){
  const ReadingList=useMemo(()=>lazy(async()=>{
    const items=await bookPlan(c.id)
    return {default:()=> <BookPlan course={c.id} items={items} live/>}
  }),[c.id])
  const rows=listed(c.id),syllabus=openingWeeks[c.id]
  const checks=rows.filter(row=>row.onPaper)
  const formulae=derivations.filter(row=>row.course===c.id)
  return <article className="page degree flow">
    <Back href="/courses">All courses</Back>
    <div className="stack">
      <Opening course={c} weeks={label(rows.length)}/>
      <div className="actions">
        <Link href={entryPath(c.id)}>Check prerequisites</Link>
        <Link href={href(c.id,'01')}>Start week 1</Link>
        <Link href={recordPath(c.id)}>Course record</Link>
        <Link href={planPath(c.id)}>Study plan</Link>
        <Link href="#books">Reading list</Link>
        <Link href="#connections">Across courses</Link>
        {reviews.some(r=>r.course===c.id)&&<Link href={sheetPath(c.id)}>Study sheet</Link>}
      </div>
      {c.prerequisites.length>0&&<p className="actions">Before this course {c.prerequisites.map(id=><Link key={id} href={href(id)}>{findCourse(id)?.title}</Link>)}</p>}
    </div>
    <StudyRecord course={c.id}/>
    <div className="degree-spread">
      <aside className="head-rule stack">
        <h2>How to study</h2>
        <p>Read the question, sketch a model on paper and try the first example before opening the steps. Save your reasoning with the assignment.</p>
        <p className="caption">Each week includes readings, worked examples, practice and an assignment. Plan several study sessions.</p>
        {isDesign(c.id)&&<Link href={fromLesson(c.id,'01')}>Senior design notebook</Link>}
        {isDesign(c.id)&&<Link href={assemblyPath}>Scanner drive study</Link>}
        {!!formulae.length&&<Link href="#derivations">Derive a formula</Link>}
        {investigations.some(r=>r.course===c.id)&&<Link href="#investigations">Data investigations</Link>}
        {!!checks.length&&<Link href="#paper-checks">Try it on paper</Link>}
        {extended.some(r=>r.course===c.id)&&<Link href="#extended">Extended problems</Link>}
        {papers.some(p=>p.current&&p.course===c.id)&&<Link href="#exams">Course exams</Link>}
        <Link href={termUrl(c.term,1)}>Term {c.term} timetable</Link>
        <Link href="/math">Review the math</Link>
        {c.id==='calc2'&&<Link href="/courses/physics1">Study Physics I alongside</Link>}
        {c.id==='physics1'&&<Link href="/courses/calc2">Study Calculus II alongside</Link>}
      </aside>
      <section className="head-rule stack">
        <h2>Weekly syllabus</h2>
        {syllabus||rows.length?<ol className="term-list">{Array.from({length:weeksInTerm},(_,i)=>{
          const row=rows[i]
          return <li key={i}>{row?<Link href={href(c.id,row.id)} className="term-line">
            <span className="mono">{row.id}</span>
            <span className="stack-tight"><strong>{row.title}</strong><span>{row.question}</span><Revision row={row}/></span>
            <ArrowRight size={19}/>
          </Link>:<div className="term-line caption"><span className="mono">{weekId(i)}</span><span>{syllabus?.[i]??'Week '+(i+1)}</span><small>Planned</small></div>}</li>
        })}</ol>:<p>This course is in preparation. You can study the open weeks from the course index.</p>}
      </section>
    </div>
    <Suspense fallback={<Loader label="Opening the reading list…"/>}><ReadingList/></Suspense>
    <FieldLink course={c.id}/>
    {!!checks.length&&<PaperSet key={c.id} course={c} rows={checks}/>}
    {!!formulae.length&&<section id="derivations" className="head-rule stack">
      <Tag>Symbolic practice</Tag>
      <h2>Derive a formula</h2>
      <p>Work in symbols before choosing numbers. Check your expression, compare equivalent forms and test a limiting case.</p>
      <div>{formulae.map(q=><Link key={q.week} className="term-line" href={formulaPath(q)}>
        <span className="mono">Week {q.week}</span>
        <strong>{q.title}</strong><ArrowRight size={18} aria-hidden/>
      </Link>)}</div>
    </section>}
    <Connections id={c.id}/>
    <CaseList course={c.id}/>
    <ExtendedList course={c.id}/>
    <div className="head-rule"><TermLaunch term={c.term}/></div>
    <CoursePapers course={c.id}/>
  </article>
}

function Sequence(){
  const recent=recentSubject(useVault())
  const seed=(useRoute().query.get('find')??'').slice(0,120)
  const [term,search]=useState(seed)
  const pageSize=10
  const [limit,show]=useState(pageSize)
  const field=useRef<HTMLInputElement>(null)
  const readings=useRef<HTMLDivElement>(null)
  useEffect(()=>{search(seed);show(pageSize)},[seed])
  useLayoutEffect(()=>{
    if(limit>pageSize)readings.current?.querySelectorAll('a')[limit-pageSize]?.focus()
  },[limit])
  function clear(){
    search('')
    show(pageSize)
    field.current?.focus()
  }
  const q=term.trim().toLowerCase()
  const results=useMemo(()=>findStudy(q),[q])
  const subjects=new Set(results.map(r=>r.course))
  const passages=results.filter(r=>r.href.split('/').length>3)
  const found=courses.filter(c=>subjects.has(c.id)||[c.title,c.question,...(openingWeeks[c.id]??[])].some(v=>v.toLowerCase().includes(q)))
  const [a,b]=courses
  return <div className="page flow degree">
    <Back href="/learn">Workshop lessons</Back>
    <header className="stack">
      <Tag>Mechanical engineering / Undergraduate coursework</Tag>
      <h1>From calculus to <em>capstone</em></h1>
      <p className="lead">Study Calculus II and Physics I side by side. Start with motion on a straight track, then build toward the design and testing of a complete machine.</p>
    </header>
    <StudyRecord/>
    <section aria-label="Start here" className="opening-pair">{[a,b].map(c=>{
      const row=listed(c.id)[0]
      return <div key={c.id} className="head-rule stack">
        <Spine id={c.id}/>
        <div className="between"><span className="mini">Term 1</span><small>{label(available(c.id))}</small></div>
        <h2>{c.title}</h2>
        {row&&<><p>{row.question}</p><div className="actions"><Action href={href(c.id,row.id)}>{row.title}</Action>
          <Link href={entryPath(c.id)} aria-label={'Check prerequisites for '+c.title}>Check prerequisites</Link>
          <Link href={href(c.id)} aria-label={c.title+' syllabus'}>Syllabus</Link>
          {deriveAt(c.id,'01')&&<Link href={href(c.id,'01')+'#derive'} aria-label={'Derive a formula in '+c.title}>Derive a formula</Link>}</div></>}
      </div>
    })}</section>
    <div className="actions"><Link href={termUrl(1,1)}>Weekly timetable</Link><Link href={planPath(recent?.id??a.id)}>Plan my study</Link><Link href={recallPath}>Practice from memory</Link><Link href="#investigations">Data investigations</Link><Link href="#extended">Extended problems</Link><Link href="#exams">Course exams and past papers</Link><Link href="#sequence">All eight terms</Link></div>
    <p className="inkline">Need a reminder about derivatives or definite integrals? Start with the <Link href="/learn/foundations">optional foundations</Link>. The <Link href="/learn">48 workshop lessons</Link> are available throughout.</p>
    <BookFinder/>
    <div className="degree-spread" id="sequence">
      <aside className="stack head-rule">
        <Tag>Eight terms</Tag><h2>Course index</h2>
        <p>Follow {courses.length} subjects over eight terms. Each subject has {weeksInTerm} weekly lessons, four data investigations, two extended problems and a take-home assignment every week.</p>
        <p>See how the courses come together in <Link href={href('capstone1','01')}>a scanner for engineering drawings</Link>. Develop the design, then <Link href={href('capstone2','01')}>test the assembled system</Link> using simulated records.</p>
        <Link href={scanner}>Senior design notebook</Link>
        <Link href={assemblyPath}>Choose a scanner drive</Link>
        <Link href="/courses#book-index">Look up a textbook page</Link>
        <label className="field">Find a subject<input ref={field} type="search" placeholder="Heat transfer, Taylor series…" maxLength={120} value={term} onChange={e=>{search(e.target.value);show(pageSize)}}/></label>
        {q&&<small role="status">{found.length} {found.length===1?'subject':'subjects'} found · {passages.length} reading {passages.length===1?'match':'matches'}</small>}
        {q&&<button type="button" className="link" onClick={clear}>Clear search</button>}
        <p className="caption">An independent program for self-study. It carries no university credit. Physical lab work and supervised design reviews need equipment and an instructor.</p>
      </aside>
      <div className="flow">
        {passages.length>0&&<section className="stack head-rule" aria-label="Coursework results">
          <h2>In the lessons</h2>
          <div ref={readings}>{passages.slice(0,limit).map(r=><Link href={r.href} key={r.href} className="ruled-row">
            <span className="stack-tight"><small>{r.caption}</small><strong>{r.title}</strong></span><ArrowUpRight size={18}/>
          </Link>)}</div>
          {passages.length>limit&&<button type="button" className="link" onClick={()=>show(limit+pageSize)}>Show more readings</button>}
        </section>}
        {terms.map((title,i)=>{
          const rows=found.filter(c=>c.term===i+1)
          return rows.length>0&&<section className="head-rule stack" key={title}>
            <div className="between"><Tag>Term {i+1}</Tag><Link href={termUrl(i+1,1)}>Term {i+1} timetable</Link></div><h2>{title}</h2>
            <ul className="term-list">{rows.map(c=>{
              const n=available(c.id)
              const contents=<><Spine id={c.id}/><span className="stack-tight"><strong>{c.title}</strong><small>{c.question}</small></span><small className="mono">{label(n)}</small>{!!n&&<ArrowUpRight size={18}/>}</>
              return <li key={c.id}>{n?<Link className="term-line subject-line" href={href(c.id)}>{contents}</Link>:<div className="term-line subject-line">{contents}</div>}</li>
            })}</ul>
            {!q&&<TermLaunch term={i+1} compact/>}
          </section>
        })}
        {!found.length&&<div className="head-rule stack"><p>No subject matches that search. Try a broader term such as “energy”.</p><button className="link" onClick={clear}>Show the full index</button></div>}
      </div>
    </div>
    <CaseList/>
    <ExtendedList/>
    <CoursePapers/>
  </div>
}
function Reader({row}:{row:WeekEntry}){
  const Article=useMemo(()=>lazy(async()=>{
    const [unit,view,problem,check]=await Promise.all([row.read(),import('./WeekReader'),deriveAt(row.course,row.id)?.read(),checkAt(row.course,row.id)])
    return {default:()=> <view.WeekReader row={row} unit={unit} formula={problem} check={check}/>}
  }),[row])
  return <Suspense fallback={<Loader label="Opening coursework…"/>}><Article/></Suspense>
}
export function Courses({id,mode}:{id:string,mode:string}){
  const {query,hash}=useRoute()
  const paper=!!mode&&papers.some(p=>p.course===id&&p.id===mode)
  const sheet=mode==='review'?reviews.find(r=>r.course===id):undefined
  const record=!!id&&!mode&&query.get('view')==='record'
  const plan=!!id&&!mode&&query.get('view')==='plan'
  const goal=chosenWeek(query)
  const recall=id==='recall'&&!mode
  const field=mode==='field-notes'?fieldNotes.find(r=>r.course===id):undefined
  const design=mode==='design'?termReviews.find(r=>id==='term-'+r.term):undefined
  const notebook=id==='senior-design'&&!mode
  const drive=id==='senior-design'&&mode==='drive'
  const timetable=!id&&!mode&&query.has('term')
  const {term,week}=readTerm(query)
  const c=findCourse(id)
  const check=mode==='readiness'?readiness.find(r=>r.course===id):undefined
  const row=weeks.find(w=>w.course===id&&w.id===mode)
  const study=investigations.find(r=>r.course===id&&mode==='lab-'+r.week)
  const connection=pairedProblems.find(r=>r.to===id&&mode==='from-'+r.from)
  const problem=extended.find(r=>r.course===id&&mode==='case-'+r.week)
  // The app shell sets a generic title on every fragment navigation.
  // Restore the exact reading when moving within a week. Exams name their own edition.
  useEffect(()=>{
    if(paper)return
    document.title=[drive?assemblyTitle:sheet?'Study sheet':plan&&c?'Study plan':record&&c?'Course record':recall?'Practice from memory':check?'Prerequisite check':notebook?'Senior design notebook':timetable?'Term '+term+' · Week '+week:field?.title??design?.title??connection?.title??problem?.title??study?.title??row?.title,c?.title??'Undergraduate coursework','Mechanical Mastery'].filter(Boolean).join(' · ')
  },[drive,check,row,study,problem,connection,c,timetable,term,week,notebook,recall,record,sheet,plan,design,field,paper,hash,query.toString()])
  if(sheet&&c)return <Suspense fallback={<Loader label="Opening the study sheet…"/>}><StudySheet key={c.id} course={c} library={sheet}/></Suspense>
  if(plan&&c)return <Suspense fallback={<Loader label="Opening your study plan…"/>}><StudyPlan key={c.id} course={c} week={goal}/></Suspense>
  if(record&&c)return <Suspense fallback={<Loader label="Opening your course record…"/>}><RecordPage key={c.id} course={c}/></Suspense>
  if(recall)return <Suspense fallback={<Loader label="Opening your review schedule…"/>}><Recall/></Suspense>
  if(field&&c)return <Suspense fallback={<Loader label="Opening field notes…"/>}><FieldNotes key={field.course} live={field}/></Suspense>
  if(design)return <Suspense fallback={<Loader label="Opening the design review…"/>}><TermDesign key={design.term} live={design}/></Suspense>
  if(drive)return <Suspense fallback={<Loader label="Opening the drive study…"/>}><Drive/></Suspense>
  if(notebook)return <Suspense fallback={<Loader label="Opening the senior design notebook…"/>}><Notebook/></Suspense>
  if(timetable)return <Suspense fallback={<Loader label="Opening the weekly timetable…"/>}><TermPlan term={term} week={week}/></Suspense>
  if(!id&&!mode)return <Sequence/>
  if(c&&!mode)return <Outline course={c}/>
  if(c&&paper)return <Suspense fallback={<Loader label="Opening assessment…"/>}><Exam course={id} form={mode}/></Suspense>
  if(check)return <Suspense fallback={<Loader label="Opening prerequisite check…"/>}><Readiness row={check}/></Suspense>
  if(connection)return <Suspense fallback={<Loader label="Opening both problems…"/>}><PairReader row={connection}/></Suspense>
  if(problem)return <Suspense fallback={<Loader label="Opening extended problem…"/>}><Extended row={problem}/></Suspense>
  if(study)return <Suspense fallback={<Loader label="Opening investigation…"/>}><Investigation row={study}/></Suspense>
  if(row)return <Reader row={row}/>
  return <section className="page narrow stack"><h1>This week isn’t available</h1><p>Only open weeks can be studied in this edition.</p><Action href="/courses">See open courses</Action></section>
}
