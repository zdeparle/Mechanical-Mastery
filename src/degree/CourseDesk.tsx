import {ArrowRight} from 'lucide-react'
import {Link} from '../core/route'
import {useVault} from '../core/vault'
import {Tag} from '../ui/base'
import {findCourse,href} from './catalog'
import {history} from './desk'
import {resume} from './paper'
import {recordPath} from './record/path'
import {Reminder} from './recall/Reminder'
import {termReviews} from './termReview'
import {history as termHistory} from './termReview/record'
import {studyProgress} from './StudyRecord'
import {sheetPath} from './review/plan'
import {returnToStudy,paperName} from './returnToStudy'
import {StudyCover} from './StudyCover'

/** Keep saved evidence separate. The other desk stays one link away. */
type Props={reminders:boolean,opening?:boolean,workshop?:{href:string,title:string}}
export default function CourseDesk({reminders,opening=false,workshop}:Props){
  const db=useVault()
  const studies=studyProgress(db)
  const design=termReviews.map(row=>termHistory(db,row).recent).filter(r=>r.at>=0).sort((a,b)=>b.at-a.at)[0]
  const {active,finished}=history()
  const paper=active[0]??finished[0]
  const place=returnToStudy(studies[0],design,paper)
  const cover=opening&&place
  const course=cover&&!cover.termReview?cover.course:studies[0]?.c??(paper&&findCourse(paper.course))
  const deskLinks=<div className="actions">
    {course&&<>
      <Link href={href(course.id)}>Syllabus</Link>
      <Link href={recordPath(course.id)}>Course record</Link>
      <Link href={sheetPath(course.id)}>Study sheet</Link>
    </>}
    <Link href={studies.length?'/courses#study-record-title':'/courses'}>{studies.length?'Your coursework':'All courses'}</Link>
  </div>
  if(cover){
    const other=studies.filter(s=>s.back!==cover.path).slice(0,2)
    return <>
      <StudyCover place={cover}/>
      <section className="course-shortcuts" aria-labelledby="desk-courses">
        <h2 className="sr" id="desk-courses">{cover.title} · Coursework</h2>
        <div className="study-tools">{deskLinks}<Link href="/courses#sequence">See the eight terms <ArrowRight size={18}/></Link></div>
        {workshop&&<Link className="ruled-row" href={workshop.href}>Resume workshop · {workshop.title}<ArrowRight size={18}/></Link>}
        {reminders&&<Reminder/>}
        {design&&design.returnTo!==cover.path&&<Link className="ruled-row" href={design.returnTo}>Term {design.row.term} design review · {design.row.title}<ArrowRight size={18}/></Link>}
        {paper&&resume(paper)!==cover.path&&<Link className="ruled-row" href={resume(paper)}>{paper.finished?'Review':'Resume'} {findCourse(paper.course)?.title} · {paperName(paper)}<ArrowRight size={18}/></Link>}
        {other.map(r=><Link className="ruled-row" key={r.c.id} href={r.back}>
          <span>{r.c.title}<small>{r.label}</small></span><ArrowRight size={18}/>
        </Link>)}
      </section>
    </>
  }
  return <>
  {opening?<section className="page stack">
    <h1>Your coursework</h1>
    <Link href="/courses">Choose a course</Link>
  </section>:null}
  <section className="page split head-rule" aria-labelledby="desk-courses">
    <div className="stack">
      <Tag>Undergraduate coursework</Tag>
      <h2 id="desk-courses">{course?.title??(place?.title||'Continue studying')}</h2>
      {design&&<Link href={design.returnTo}>Term {design.row.term} design review · {design.row.title}</Link>}
      {studies[0]&&<Link href={studies[0].back} className="link">Return to {studies[0].label} <ArrowRight size={18}/></Link>}
      {paper&&<Link href={resume(paper)}>{paper.finished?'Review':'Resume'} {findCourse(paper.course)?.title} · {paperName(paper)}</Link>}
      {deskLinks}
    </div>
    <div className="stack">
      {reminders&&<Reminder/>}
      {studies.slice(1,3).map(r=><Link className="ruled-row" key={r.c.id} href={r.back}>
        <span>{r.c.title}<small>{r.label}</small></span><ArrowRight size={18}/>
      </Link>)}
      <Link href="/courses#sequence">See the eight terms <ArrowRight size={18}/></Link>
    </div>
  </section>
  </>
}
