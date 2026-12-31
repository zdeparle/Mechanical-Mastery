import type {Script} from '../degree/paper'
import type {Sheet} from './sheets'
import type {Journey} from './study'
import type {Vault} from './vault'

type Records=Pick<Vault,'list'|'entry'|'get'|'hasPrefix'>
const courses=['coursework:','termreview:','coursegrade:','coursepaper:']

/** Use the save clock for both origins. Looking at a syllabus, choosing a
 * session length or syncing existing records never moves someone's place. */
export function hasStudies(db:Records){
  return courses.some(key=>db.hasPrefix(key))
}
export function newerStudy(db:Records){
  const then=db.entry('journey')?.at??-1
  for(const prefix of courses){
    if(!db.hasPrefix(prefix))continue
    for(const r of db.list(prefix)){
      if(r.at<=then)break
      if(typeof r.value==='string'?!r.value.trim():!r.value)continue
      return true
    }
  }
  return false
}

/** A running timed paper takes precedence. With a clock in each book,
 * show the more urgent paper and keep the other within reach. */
export function studyFirst(db:Records,last?:Journey){
  if(!last)return true
  const id=last.route.startsWith('/session/')?last.route.slice(9):''
  const sheet=id&&!db.entry('submit:'+id)?db.get<Sheet>('sheet:'+id):undefined
  const workshop=sheet&&!sheet.finished&&sheet.deadline||Infinity
  const course=db.list<Script>('coursepaper:').reduce((at,{value:p})=>
    p?.deadline&&!p.finished&&!db.entry('coursegrade:'+p.id)?Math.min(at,p.deadline):at,Infinity)
  if(workshop!==course)return course<workshop
  return newerStudy(db)
}
