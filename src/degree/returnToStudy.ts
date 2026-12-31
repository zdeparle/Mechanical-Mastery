import {findCourse,type Course} from './catalog'
import {resume,type Script} from './paper'
import type {ReviewRow} from './termReview/design'

type Place={c:Course,at:number,back:string,label:string}
type Review={at:number,row:ReviewRow,returnTo:string}
export type Bookmark={
  course:Course,title:string,description:string,action:string,
  path:string,termReview?:boolean,at:number
}

export function paperName(p:Script){
  return (p.form.startsWith('mid')?'Midterm ':'Final ')+p.form.slice(-1).toUpperCase()
}

/** The desk is for navigating back, never for judging proficiency. Keep
 * private text out of the result. A running clock has first priority. */
export function returnToStudy(place?:Place,review?:Review,paper?:Script):Bookmark|undefined{
  let mark:Bookmark|undefined=place&&{
    course:place.c,title:place.c.title,description:place.label,
    action:'Continue studying',path:place.back,at:place.at
  }
  if(review&&(!mark||review.at>mark.at)){
    const subject=findCourse(review.row.subjects[0]?.course)
    if(subject)mark={
      course:subject,title:review.row.title,description:'Term '+review.row.term+' design review',
      path:review.returnTo,termReview:true,action:'Continue the review',at:review.at
    }
  }
  if(!paper)return mark
  const course=findCourse(paper.course)
  const timed=!paper.finished&&paper.deadline>0
  const at=paper.finished||Math.max(paper.started,paper.observed)
  if(!course||!timed&&mark&&mark.at>at)return mark
  const where=paper.finished?'Submitted':paper.review?'Check before submitting':
    'Question '+(paper.index+1)+' of '+paper.rows.length
  return {
    course,title:course.title,path:resume(paper),at,
    description:paperName(paper)+' · '+where+(timed?' · Clock running':''),
    action:paper.finished?'Review answers':'Resume exam'
  }
}
