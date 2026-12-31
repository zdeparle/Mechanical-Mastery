import {Link} from '../../core/route'
import {volumeFor} from '../books/volumes'
import {findCourse,href,openingWeeks} from '../catalog'
import {assignmentFor} from '../entry/assignment'
import type {DesignReview} from './design'

/** Choose the section used by the specific week. A volume may serve
 * several courses, and a single course can use more than one book. */
export function ReviewBooks({subjects}:Pick<DesignReview,'subjects'>){
  return <section className="stack head-rule review-books" id="review-books">
    <h2>Check the methods you used</h2>
    <p>Which assumption in your first recommendation did you have to revisit? Compare the changed conditions with the ones in that lesson.</p>
    {subjects.map(({course,week,method})=>{
      const source=assignmentFor(href(course,week))
      if(!source)return null
      return <div key={course} className="stack-tight" data-volume={volumeFor(course)}>
        <span className="mini">{findCourse(course)!.title} · Week {week}</span>
        <h3>{openingWeeks[course][Number(week)-1]}</h3>
        <p>{method}</p>
        <Link href={source.href}>{source.text}</Link>
        <small>{source.pdf}</small>
      </div>
    })}
  </section>
}
