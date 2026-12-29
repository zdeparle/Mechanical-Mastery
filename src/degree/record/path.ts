import {href,findCourse} from '../catalog'
import type {Vault} from '../../core/vault'
import type {Script} from '../paper'
/** Shared URLs open the public syllabus when scripting is unavailable.
 * No saved response or session identifier is part of this address. */
export const recordPath=(course:string)=>href(course)+'?view=record'

/** Pick the most recently saved subject without loading the lessons. */
export function recentSubject(db:Pick<Vault,'hasPrefix'|'list'>){
  const latest=[]
  if(db.hasPrefix('coursework:')){
    const row=db.list('coursework:').find(r=>r.value!==''&&findCourse(r.key.split(':')[1]))
    if(row)latest.push({course:row.key.split(':')[1],at:row.at})
  }
  for(const prefix of ['coursepaper:','coursegrade:']){
    if(!db.hasPrefix(prefix))continue
    const row=db.list<Script>(prefix).find(r=>r.value&&findCourse(r.value.course))
    if(row?.value)latest.push({course:row.value.course,at:row.at})
  }
  return findCourse(latest.sort((a,b)=>b.at-a.at)[0]?.course??'')
}
