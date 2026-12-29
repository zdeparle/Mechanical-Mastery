import type {Vault} from '../../core/vault'
import {practiceEntry,practiceTime} from '../first'
import {href} from '../catalog'
import type {LinkRow,StudyLink} from './types'

export const casePath=(r:LinkRow)=>href(r.to,'from-'+r.from)
export const questionKey=(r:LinkRow,item:1|2)=>'coursework:'+r.to+':'+r.after+':link-'+r.edition+'-q'+item
export const versionPath=(current:StudyLink,row:LinkRow)=>
  casePath(current)+(current.edition===row.edition?'':'?edition='+row.edition)
export const publishedPair=(r:StudyLink,edition:string|null)=>
  edition===null||edition===r.edition?r:r.previous?.find(q=>q.edition===edition)

type Book=Pick<Vault,'entry'>
export function caseRecord(db:Book,r:LinkRow){
  const items=([1,2] as const).map(i=>{
    const row=practiceEntry(db,questionKey(r,i))
    const value=row?.value
    const tried=!!value?.tries
    const editing=!!value&&value.entry!==value.submitted&&(tried||!!value.entry.trim())
    const touched=tried||editing||!!(value?.help||value?.reveal)
    const at=tried&&!editing?practiceTime(db,questionKey(r,i),row):touched&&row?row.at:-1
    return {at,tried,editing,guided:!!(value?.help||value?.reveal),revealed:!!value?.reveal,first:value?.first??'open'}
  })
  const latest=items[0].at>=items[1].at?0:1
  const checked=items.filter(t=>t.tried).length
  const first=items.filter(t=>t.first==='met').length
  return {items,checked,first,at:items[latest].at,latest,editing:items.some(i=>i.editing)}
}
export function connectionProgress(db:Book,r:StudyLink){
  const versions=[r,...(r.previous??[])].map(row=>({
    row,path:versionPath(r,row),...caseRecord(db,row)
  }))
  const recent=versions.reduce((a,b)=>a.at>=b.at?a:b)
  const position=recent.path+'#problem-'+(recent.latest+1)
  return {...versions[0],older:versions.slice(1).filter(v=>v.at>=0),recent,position}
}
