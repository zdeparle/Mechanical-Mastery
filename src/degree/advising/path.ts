import {courses,findCourse,href,weeksInTerm,type Course} from '../catalog'

/** A saved bookmark describes an intention alone. It never fixes a learner to
 * a path or carries a result, a response, an attempt id or a private profile. */
export function planPath(course:string,week?:string){
  const subject=findCourse(course)
  if(!subject)return '/courses'
  const n=week&&/^\d{1,2}$/.test(week)?Number(week):0
  return href(subject.id)+'?view=plan'+(n>=1&&n<=weeksInTerm?'&week='+n:'')
}
export function chosenWeek(params:URLSearchParams){
  const values=params.getAll('week')
  if(values.length!==1||!/^\d{1,2}$/.test(values[0]))return
  const n=Number(values[0])
  return n>=1&&n<=weeksInTerm?String(n).padStart(2,'0'):undefined
}

/** Catalog order is chronological. A diamond of prerequisite courses should
 * count each earlier subject once, including at senior design. */
export function foundations(goal:Course){
  const ids=new Set<string>()
  const visit=(course:Course)=>{
    for(const id of course.prerequisites){
      const before=findCourse(id)
      if(!before||before.term>=course.term||ids.has(id))continue
      ids.add(id)
      visit(before)
    }
  }
  visit(goal)
  const all=courses.filter(c=>ids.has(c.id))
  return {direct:all.filter(c=>goal.prerequisites.includes(c.id)),earlier:all.filter(c=>!goal.prerequisites.includes(c.id)),all}
}
