import {href} from '../catalog'
import {readingId} from '../reading-id'
import {isDesign} from '../project/brief'
import type {Companion} from './editions'

export function readingAddress(course:string,week:string){
  const anchor=isDesign(course)?readingId(course,week,0):'textbook'
  return href(course,week)+'#'+anchor
}

export function readingLink(course:string,item:Companion){
  return readingAddress(course,item.week)
}
