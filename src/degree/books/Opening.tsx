import {Link} from '../../core/route'
import type {Course} from '../catalog'
import {books,pages,type Passage} from './editions'
import {readingId} from '../reading-id'
import {volumeFor} from './volumes'
import {Frontispiece} from './Frontispiece'

/** The book is credited as a reading. Our course title, illustrations and
 * week/section numbers belong to the course, independent of book pagination. */
export function Opening({course:c,weeks}:{course:Course,weeks:string}){
  const volume=volumeFor(c.id)!
  const [title,author,edition]=books[volume]
  const [subject,part]=c.title.split(' · ')
  return <header className="volume-cover" data-subject={c.id}>
    <div className="volume-name">
      <div className="volume-line">Term {c.term} <span>{weeks}</span></div>
      <h1>{part?<><span>{subject}</span><span className="volume-part"><span className="sr"> · </span>{part}</span></>:c.title}</h1>
      <p className="volume-question">{c.question}</p>
    </div>
    <div aria-hidden="true" className="volume-plate"><Frontispiece subject={c.id}/></div>
    <div className="volume-credit">
      <span>Companion text</span>
      <cite>{title}</cite>
      <span>{author} · {edition} edition</span>
    </div>
  </header>
}

export function WeekHeading({course,unit,check}:{course:Course,unit:{id:string,title:string,question:string,drive?:{source:Passage}},check?:Passage}){
  const reading=unit.drive?.source??check
  const anchor=unit.drive?readingId(course.id,unit.id,0):'textbook'
  return <div className="chapter-leaf">
    <span className="chapter-mark"><span>Week </span><b>{unit.id}</b></span>
    <div className="chapter-name">
      <div className="chapter-running">Term {course.term}
        {reading&&<Link href={'#'+anchor}><cite>{books[reading.book][0]}</cite> · {pages(reading)}</Link>}
      </div>
      <h1>{unit.title}</h1>
    </div>
    <p className="lead">{unit.question}</p>
  </div>
}

export function Spine({id}:{id:string}){
  const volume=volumeFor(id)!
  return <span className="volume-spine" data-binding={volume} aria-hidden="true"/>
}
