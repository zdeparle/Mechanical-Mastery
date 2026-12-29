import type {Entry} from '../core/records'
import {practiceEntry} from './first'
import type {Work} from './mark'
import type {Vault} from '../core/vault'

/** The prompt that was current at the time of an earlier response is part
 * of its meaning. Never interpret a stored choice as a new option index. */
export type EarlierPrompt={
  reason:string,prompt:string,math?:string,choices?:string[],label?:string,unit?:string
}
export function previous(db:Pick<Vault,'entry'>,slot:string,former?:string[]){
  if(!former)return []
  return former.map(code=>practiceEntry(db,slot.replace(/[0-9a-f]{12}(?=-q\d+$|$)/,code)))
    .filter((e):e is Entry<Work>&{value:Work}=>!!e?.value&&!!(e.value.tries||e.value.entry.trim()||e.value.help||e.value.reveal))
    .sort((a,b)=>b.at-a.at)
}
export function originalAnswer(view:EarlierPrompt,value:string){
  if(!value.trim())return 'No answer entered'
  if(!view.choices)return value
  if(!/^\d+$/.test(value))return 'No matching choice'
  return view.choices[Number(value)]??'No matching choice'
}
