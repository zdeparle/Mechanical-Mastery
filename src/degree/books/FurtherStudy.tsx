import {useEffect,useState} from 'react'
import {Link} from '../../core/route'
import {bookPlan} from './library'
import {books,pages,type Companion} from './editions'
import {readingLink} from './readingLink'

/** The review belongs to the submitted edition. A reference to today's
 * syllabus is supplemental and must never hold up the mark or solution. */
export function useReadingList(course:string,current:boolean){
  const [list,setList]=useState<Companion[]>([])
  useEffect(()=>{
    if(!current)return
    let active=true
    void bookPlan(course).then(rows=>{if(active)setList(rows)},()=>{/* Keep the marked paper readable offline. */})
    return ()=>{active=false}
  },[course,current])
  return list
}

export function FurtherStudy({course,item}:{course:string,item?:Companion}){
  if(!item)return null
  const [title,,edition]=books[item.book]
  return <div className="exam-reading stack-tight">
    <span className="mini">Week {item.week} reading</span>
    <p><cite>{title}</cite> · {edition} edition · Section {item.section} · {pages(item)}</p>
    <p>{item.focus}</p>
    <Link href={readingLink(course,item)}>{'title' in item?'Follow the design case':'Try the reading problem'}</Link>
  </div>
}
