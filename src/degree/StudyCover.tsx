import {ArrowRight} from 'lucide-react'
import {Link} from '../core/route'
import {Tag} from '../ui/base'
import {Frontispiece} from './books/Frontispiece'
import {books} from './books/editions'
import {weeks} from './editions'
import {volumeFor} from './books/volumes'
import type {Bookmark} from './returnToStudy'
import './books/binding.css'
import './studyCover.css'

export function StudyCover({place}:{place:Bookmark}){
  const c=place.course
  const book=volumeFor(c.id)!
  const key=/^Week (\d{2}) ·/.exec(place.description)?.[1]
  const week=key&&weeks.find(w=>w.course===c.id&&w.id===key)
  const [name,author,edition]=books[book]
  const [main,part]=place.title.split(' · ')
  return <section className="study-cover" aria-labelledby="subject-at-hand">
    <div className="study-title">
      <Tag>Continue learning</Tag>
      <h1 id="subject-at-hand" data-long={main.length>22||undefined}>{main}
        {part&&<em><span className="sr"> · </span>{part}</em>}
      </h1>
      <p>{week&&<strong>{week.title}</strong>}<span className={week?'mono':undefined}>{place.description}</span></p>
      <div className="actions">
        <Link className="primary" href={place.path}>{place.action} <ArrowRight size={21}/></Link>
        <Link className="link" href="/today#plan">Plan a session</Link>
      </div>
    </div>
    <figure className="study-drawing" data-binding={book} data-subject={c.id}>
      <div className="study-sheet">
        <Frontispiece subject={c.id}/>
      </div>
      <figcaption>
        <span className="mono">Term {String(c.term).padStart(2,'0')}</span>
        {place.termReview?<span>{c.title}</span>:<span><cite>{name}</cite><small>{author} · {edition} edition</small></span>}
      </figcaption>
    </figure>
  </section>
}
