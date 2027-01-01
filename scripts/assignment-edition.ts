import {createHash} from 'node:crypto'
import type {Week} from '../src/degree/types'

/** These two ungraded comparison guides originally specified the intended
 * method in the review but left an alternate reading in the assignment.
 * Retain the first draft and annotations for these exact clarifications.
 * Any further prompt, ordering or excerpt edit gets the normal new key.
 * This function must never be used for a scored task. */
export function annotationEdition(course:string,week:string,a:Week['assignment'],excerpt:string){
  const digest=createHash('sha256').update(JSON.stringify([a.title,a.deliverables,excerpt])).digest('hex').slice(0,12)
  if(course==='calc2'&&week==='12'&&digest==='3776d19728ff')return '770c814d6562'
  if(course==='physics2'&&week==='06'&&digest==='6355a46b754d')return 'e4c4117187b1'
  return digest
}
