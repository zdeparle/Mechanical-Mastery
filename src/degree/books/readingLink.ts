import {href} from '../catalog'
import {readingId} from '../reading-id'
import type {Companion} from './editions'

export function readingLink(course:string,item:Companion){
  const anchor='title' in item?readingId(course,item.week,0):'textbook'
  return href(course,item.week)+'#'+anchor
}
