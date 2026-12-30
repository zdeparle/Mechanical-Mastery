import {Measured} from '../Measured'
import {Link} from '../../core/route'
import {href} from '../catalog'
import {readingLink} from './readingLink'
import {volumeFor} from './volumes'
import {MarginEditor,CourseNotes} from './Margin'
import {Locator} from './Locator'
import {books,pages,type Companion,type ReadingCheck} from './editions'

export function Seminar({check:r,course,live=false}:{check:ReadingCheck,course:string,live?:boolean}){
  const explanation=<details className="book-answer">
    <summary>Compare your reasoning</summary>
    <p><Measured text={r.explain}/></p>
  </details>
  return <section className="book-exercise head-rule stack" id="textbook">
    <h2>Textbook study</h2>
    <Locator source={r} live={live}/>
    <div className="stack-tight">
      <h3>Apply the reading</h3>
      <p><Measured text={r.ask}/></p>
    </div>
    {live?<MarginEditor key={r.week} course={course} item={r}>{explanation}</MarginEditor>:explanation}
    <Link className="caption" href={href(course)+'#books'}>Reading list for this course</Link>
  </section>
}

export function BookPlan({course,items,live=false}:{course:string,items:Companion[],live?:boolean}){
  return <section id="books" className="book-plan head-rule stack">
    <h2>Reading list</h2>
    <p>Choose a week to see what to look for in the book. You can solve each problem from the information given in the lesson.</p>
    <Link className="caption" href={'/courses?book='+volumeFor(course)+'#book-index'}>Find readings from this textbook in other courses</Link>
    {live&&<CourseNotes course={course} items={items}/>}
    <ol>{items.map(r=>{
      const [title,author,edition]=books[r.book]
      const design='title' in r
      return <li key={r.week}>
        <Link className="book-entry" href={readingLink(course,r)}>
          <span className="mini">Week {r.week}</span>
          <span className="book-focus">{design?r.title:r.focus}</span>
          <span className="book-reference"><cite>{title}</cite> · {edition} edition
            <small>{author} · Section {r.section} · {pages(r)}</small>
          </span>
        </Link>
      </li>
    })}</ol>
  </section>
}
