import {books,pages,type Companion} from './editions'
import {margins} from './margins'
import {workbookKey} from '../mark'
import type {Entry} from '../../core/records'
import type {Margin} from './validMargin'

export function marginFor(course:string,item:Companion){
  const edition=margins[course]?.[Number(item.week)-1]
  if(!edition)throw Error('Missing reading edition')
  const [name,,number]=books[item.book]
  const reference=name+' · '+number+' edition · Section '+item.section+' · '+pages(item)
  const question='ask' in item?item.ask:item.record
  const prefix=workbookKey(course,item.week,'margin-')
  const key=prefix+edition
  return {reference,question,prefix,key,work:key+'-work',change:key+'-change'}
}

export type NoteSet={key:string,week:string,reference:string,question:string,work:string,change:string,current:boolean}
export function collectMargins(active:string,entries:Entry<Margin>[]){
  const sets=new Map<string,NoteSet>()
  for(const {key,value} of entries){
    if(!value?.text.trim())continue
    const pos=key.lastIndexOf('-'),base=key.slice(0,pos)
    const part=key.slice(pos+1)
    if(part!=='work'&&part!=='change')continue
    const note=sets.get(base)??{key:base,week:key.split(':')[2],reference:value.reference,question:value.question,
      work:'',change:'',current:base===active}
    note[part]=value.text
    sets.set(base,note)
  }
  return [...sets.values()].sort((a,b)=>Number(b.current)-Number(a.current))
}
