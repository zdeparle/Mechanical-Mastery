import {Link} from '../../core/route'
import {href,openingWeeks} from '../catalog'
import {assignmentFor} from '../entry/assignment'

export function caseReading(course:string,weeks:string[]){
  return weeks.map(week=>({
    ...assignmentFor(href(course,week))!,
    title:'Week '+week+' · '+openingWeeks[course][Number(week)-1]
  }))
}

/** Cite the actual passage for each week, including weeks taught from
 * a different reference from the one on the course cover. */
export function Sources({course,weeks}:{course:string,weeks:string[]}){
  return <section className="case-reading stack head-rule" id="case-reading">
    <h2>Read alongside your solution</h2>
    <p>Pick one assumption from your solution. Where does the text use it, and would it still hold under the changed conditions?</p>
    {caseReading(course,weeks).map(source=><div key={source.href} className="stack-tight">
      <h3>{source.title}</h3>
      <Link href={source.href}>{source.text}</Link>
      <small>{source.pdf}</small>
    </div>)}
  </section>
}
