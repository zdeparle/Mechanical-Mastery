import type {Entry} from '../core/records'
import type {Vault} from '../core/vault'
import {fresh,type Work} from './mark'

type Book=Pick<Vault,'entry'>
export type FirstAnswer={
  submitted:string
  first:Exclude<Work['first'],'open'>
}
export const firstKey=(slot:string)=>slot+'-first'

/** Older work is recoverable only while there is exactly one checked answer.
 * The live entry might be an unsubmitted edit. Never use it as evidence. */
export function singleAnswer(work:Work):FirstAnswer|undefined{
  if(work.tries===1&&work.first!=='open'&&work.submitted.trim()){
    return {submitted:work.submitted,first:work.first}
  }
}

export function saveFirst(db:Pick<Vault,'entry'|'put'>,slot:string,work:Work){
  const key=firstKey(slot)
  if(db.entry(key))return
  const first=singleAnswer(work)
  if(first)db.put(key,first)
}

/** The first check and editable solution synchronize independently. Keep a
 * newer draft intact when its immutable first check arrives from another tab. */
export function practiceEntry(db:Book,key:string):Entry<Work>|undefined{
  const row=db.entry<Work>(key)
  const receipt=db.entry<FirstAnswer>(firstKey(key))
  const answer=receipt?.value
  if(!answer)return row
  const current=row?.value
  if(!current)return {...receipt,key,value:{...fresh,...answer,entry:answer.submitted,tries:1}}
  if(current.tries>0){
    if(current.first===answer.first)return row
    return {...row,value:{...current,first:answer.first}}
  }
  return {...row,at:Math.max(row.at,receipt.at),value:{...current,...answer,tries:1}}
}
export function practiceTime(db:Book,key:string,row=practiceEntry(db,key)){
  const work=row?.value
  if(!row||!work?.tries)return -1
  if(work.checkedAt!==undefined)return Math.min(row.at,work.checkedAt)
  const first=work.tries===1?db.entry<FirstAnswer>(firstKey(key)):undefined
  return first?.value?.submitted===work.submitted?Math.min(row.at,first.at):row.at
}
export function practiceWork(db:Book,key:string){
  return practiceEntry(db,key)?.value??undefined
}
