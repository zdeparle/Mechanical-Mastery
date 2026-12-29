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

/** Workshop visits and university coursework use separate evidence. A
 * course return link must never supersede a half-finished workshop task. */
export default function CourseDesk({reminders}:{reminders:boolean}){
  const db=useVault()
  const studies=studyProgress(db)
  const design=termReviews.map(row=>termHistory(db,row).recent).filter(r=>r.at>=0).sort((a,b)=>b.at-a.at)[0]
  const {active,finished}=history()
  const paper=active[0]??finished[0]
  const course=studies[0]?.c??(paper&&findCourse(paper.course))
  return <section className="page split head-rule" aria-labelledby="desk-courses">
    <div className="stack">
      <Tag>Undergraduate coursework</Tag>
      <h2 id="desk-courses">{course?.title??'Continue studying'}</h2>
      {design&&<Link href={design.returnTo}>Term {design.row.term} design review · {design.row.title}</Link>}
      {studies[0]&&<Link href={studies[0].back} className="link">Return to {studies[0].label} <ArrowRight size={18}/></Link>}
      {paper&&<Link href={resume(paper)}>{paper.finished?'Review':'Resume'} {findCourse(paper.course)?.title} · {paper.form.startsWith('mid')?'Midterm':'Final'} {paper.form.slice(-1).toUpperCase()}</Link>}
      <div className="actions">
        {course&&<><Link href={href(course.id)}>Syllabus</Link><Link href={recordPath(course.id)}>Course record</Link></>}
        <Link href={studies.length?'/courses#study-record-title':'/courses'}>{studies.length?'Your coursework':'All courses'}</Link>
      </div>
    </div>
    <div className="stack">
      {reminders&&<Reminder/>}
      {studies.slice(1,3).map(r=><Link className="ruled-row" key={r.c.id} href={r.back}>
        <span>{r.c.title}<small>{r.label}</small></span><ArrowRight size={18}/>
      </Link>)}
      <Link href="/courses#sequence">See the eight terms <ArrowRight size={18}/></Link>
    </div>
  </section>
}
