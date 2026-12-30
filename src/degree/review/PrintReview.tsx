import {SheetCitation} from './SheetCitation'
import {Measured} from '../Measured'
import {Equation} from '../../ui/formula'
import {PrintBlank} from '../Worksheet'
import type {Course} from '../catalog'
import type {ReviewPage} from './schema'
import {printedPages,sheetPath} from './plan'

// Print only the public authored text. Draft work, marks and the open state
// of explanations stay out of both documents, including in a signed-in tab.
export function PrintReview({course,pages,answers}:{course:Course,pages:ReviewPage[],answers:boolean}){
  const groups=printedPages(pages,answers)
  return <PrintBlank label={answers?'Print worked notes':'Print questions only'}>
    <article className="study-print review-paper" data-answers={answers}>
      {groups.map((rows,page)=><div className="review-paper-page" key={page}>
        <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Term {course.term} / {page+1} of {groups.length}</span></div>
        <p className="study-print-course">{answers?'Worked notes':'Questions for review'} · {sheetPath(course.id)}</p>
        <h1>{course.title}</h1>
        {rows.map(row=><section key={row.week}>
          <h2>{row.week} {row.title}</h2>
          <p><Measured text={row.question}/></p>
          {answers?<div className="review-paper-answer">
            <p><strong>Reasoning. </strong><Measured text={row.answer}/></p>
            {row.math&&<Equation value={row.math}/>}
            <p><strong>Conditions. </strong><Measured text={row.conditions}/></p>
            <p><strong>Check. </strong><Measured text={row.check}/></p>
            <p className="study-print-return">Reading {row.reading} · {row.reference.title}</p>
            <p className="study-print-return">Week {row.week} text · <SheetCitation entry={row.reference.passage}/></p>
          </div>:<div className="study-print-lines" aria-hidden>{Array.from({length:5},(_,i)=><i key={i}/>)}</div>}
        </section>)}
      </div>)}
    </article>
  </PrintBlank>
}
