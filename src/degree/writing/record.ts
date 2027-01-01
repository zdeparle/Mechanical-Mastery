import {href} from '../catalog'
import {workbookKey} from '../mark'
import type {Week} from '../types'
import type {Vault} from '../../core/vault'

export type Guide={week:string,criteria:string[],excerpt:string,diagnosis:string,revision:string}
export type Publication={course:string,items:{week:string,edition:string,size:number}[],read:()=>Promise<Guide[]>}
export type Place={course:string,id:string}
export type Copy={text:string,reviewed:boolean}
export type Annotation={mark:''|'shown'|'revise'|'unsure',evidence:string}
export type Reflection={response:string,revealed:boolean}
export type GuideInfo=Publication['items'][number]&{row:Place}
export const labels={shown:'Shown in my work',revise:'Needs revision',unsure:'Unsure','':'Not checked'}
export const blank:Annotation={mark:'',evidence:''}
export const empty:Reflection={response:'',revealed:false}
export const copyKey=(t:Place)=>workbookKey(t.course,t.id,'writing-draft')
export const guideKey=(info:GuideInfo,index?:number)=>workbookKey(info.row.course,info.row.id,
  'writing-'+info.edition+'-'+(index===undefined?'reflection':'item'+(index+1)))
export function summary(notes:Annotation[]){
  let shown=0,revisit=0,unread=0
  for(const n of notes){
    if(n.mark==='shown')shown++
    else if(n.mark==='')unread++
    else revisit++
  }
  return {shown,revisit,unread}
}
export function assignments(db:Pick<Vault,'get'>,info:GuideInfo){
  return Array.from({length:info.size},(_,i)=>db.get<Annotation>(guideKey(info,i))??blank)
}
export function writeup(db:Pick<Vault,'get'>,row:Place,work:Week['assignment'],info?:GuideInfo){
  const original=db.get<Copy>(copyKey(row))
  const current=db.get<string>(workbookKey(row.course,row.id,'notes'))??''
  const lines=[work.title,'Mechanical Mastery · '+href(row.course,row.id)+'#assignment','',work.brief,'']
  if(work.clarification&&(current.trim()||original))lines.push(work.clarification,'')
  if(original)lines.push(original.reviewed?'Saved after opening the review':'At first review',
    original.text.trim()?original.text:'No text saved.','')
  lines.push('Current work',current.trim()?current:'No text entered.','','Self-assessment')
  const notes=info?assignments(db,info):[]
  work.deliverables.forEach((d,i)=>{
    const r=notes[i]
    lines.push((i+1)+'. '+d)
    if(r)lines.push(labels[r.mark])
    if(r?.evidence.trim())lines.push(r.evidence)
    lines.push('')
  })
  const reflection=info?db.get<Reflection>(guideKey(info)):null
  if(reflection?.response.trim())lines.push('My comments on the sample',reflection.response,'')
  lines.push('Self-assessment only. No grade assigned.')
  return lines.join('\n')
}
