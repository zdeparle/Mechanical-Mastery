import {Link} from '../../core/route'
import {href} from '../catalog'
import {readingId} from '../reading-id'
import {Locator} from './Locator'
import {books,pages,type Companion,type ReadingCheck} from './editions'

export function Seminar({check:r,course,live=false}:{check:ReadingCheck,course:string,live?:boolean}){
  return <section className="book-exercise head-rule stack" id="textbook">
    <h2>Textbook study</h2>
    <Locator source={r} live={live}/>
    <div className="stack-tight">
      <h3>Apply the reading</h3>
      <p>{r.ask}</p>
    </div>
    <details className="book-answer">
      <summary>Compare your reasoning</summary>
      <p>{r.explain}</p>
    </details>
    <Link className="caption" href={href(course)+'#books'}>Reading list for this course</Link>
  </section>
}

export function BookPlan({course,items}:{course:string,items:Companion[]}){
  return <section id="books" className="book-plan head-rule stack">
    <h2>Reading list</h2>
    <p>Choose a week to see what to look for in the book. You can solve each problem from the information given in the lesson.</p>
    <ol>{items.map(r=>{
      const [title,author,edition]=books[r.book]
      const design='title' in r
      const anchor=design?readingId(course,r.week,0):'textbook'
      return <li key={r.week}>
        <Link className="book-entry" href={href(course,r.week)+'#'+anchor}>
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
