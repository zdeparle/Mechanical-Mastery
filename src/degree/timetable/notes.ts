import type {Vault} from '../../core/vault'
import {connections} from '../connections'
import {weekId} from '../catalog'
import editions from './editions.json'

export type Margin='reason'|'revision'
export type Note={title:string,prompt:string,text:string}
type Source=Pick<Vault,'list'>
export const noteId=(term:number,week:number)=>weekId(term-1)+'-'+weekId(week-1)
export const exerciseKey=(term:number,week:number)=>{
  const id=noteId(term,week)
  return 'termnote:'+id+':'+editions[id as keyof typeof editions]
}
export const responseKey=(term:number,week:number,slot:Margin)=>exerciseKey(term,week)+':'+slot
export const noteFor=(term:number,week:number,text=''):Note=>{
  const [title,prompt]=connections[term][week-1]
  return {title,prompt,text}
}

export type Page={id:string,week:number,current:boolean,title:string,prompt:string,reason:string,revision:string}
export function termNotes(db:Source,term:number){
  // Group the two margins by the actual question. A newer exercise in
  // the same timetable slot must never inherit an earlier answer.
  const groups=new Map<string,Page>()
  for(const {key,value} of db.list<Note>('termnote:'+weekId(term-1)+'-')){
    if(!value||!value.text.trim())continue
    const [,num,edition,kind]=key.split(':')
    const week=Number(num.slice(-2)),id=num+':'+edition
    const current=exerciseKey(term,week)==='termnote:'+id
    const {title,prompt}=current?noteFor(term,week):value
    const group=groups.get(id)??{id,week,current,title,prompt,reason:'',revision:''}
    if(kind==='reason')group.reason=value.text
    if(kind==='revision')group.revision=value.text
    groups.set(id,group)
  }
  return [...groups.values()].sort((a,b)=>a.week-b.week||Number(b.current)-Number(a.current))
}

export function toText(term:number,pages:Page[]){
  const result=['Mechanical Mastery · Term '+term,'Across subjects · Private notes','']
  for(const row of pages){
    result.push('Week '+weekId(row.week-1)+(row.current?'':' · Earlier question'),row.title,row.prompt,'')
    if(row.reason)result.push('My reasoning',row.reason,'')
    if(row.revision)result.push('After comparing',row.revision,'')
    result.push('Question '+row.id,'')
  }
  return result.join('\n')+'\n'
}
