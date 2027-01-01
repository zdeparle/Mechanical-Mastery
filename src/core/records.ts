import {fixedFieldNote} from '../degree/field/validation.js'
import {fixedAssembly} from '../degree/project/assembly/validation.js'
import {fixedTermReview} from '../degree/termReview/validation.js'
import {fixedFormula} from '../degree/algebra/validation.js'
import {fixedExample} from '../degree/tutorial/validation.js'
import {fixedPractice} from '../degree/first-validation.js'
import {fixedDraft} from '../degree/writing/validation.js'
import {fixedRecall} from '../degree/recall/validation.js'
import {fixedCheck} from '../degree/entry/validation.js'
import {validPayload} from './payload.js'
/** Data shared by the local database, import, and both sync transports. */
export type Entry<T=unknown>={key:string,rev:string,at:number,value:T|null}
export type Archive={app:'mechanical-mastery',schema:2,exported:number,entries:Entry[]}
export const validKey=(key:unknown):key is string=>typeof key==='string'&&/^[a-z][a-zA-Z0-9_.:-]{0,165}$/.test(key)&&!['__proto__','prototype','constructor'].includes(key)
export function safeData(v:unknown,depth=0):boolean{
  if(depth>14)return false
  if(v===null||typeof v==='boolean')return true
  if(typeof v==='number')return Number.isFinite(v)
  if(typeof v==='string')return v.length<=20000
  if(Array.isArray(v))return v.length<=1024&&v.every(el=>safeData(el,depth+1))
  if(typeof v==='object')return Object.keys(v).length<=500&&Object.entries(v).every(([k,value])=>k.length<200&&!['__proto__','prototype','constructor'].includes(k)&&safeData(value,depth+1))
  return false
}
export function validEntry(e:unknown):e is Entry{
  if(!e||typeof e!=='object')return false
  const v=e as Entry
  return validKey(v.key)&&typeof v.rev==='string'&&/^[a-zA-Z0-9_.-]{1,96}$/.test(v.rev)&&
    Number.isSafeInteger(v.at)&&v.at>=0&&v.at<8e15&&safeData(v.value)&&
    JSON.stringify(v.value).length<420000
}
export function transferable(e:unknown):e is Entry{
  return validEntry(e)&&validPayload(e.key,e.value)
}
// Opening the independent data commits the written forecast, including an
// explicit skip. As with exam submissions, a late draft cannot replace it.
export const handInRecord=(key:string)=>fixedAssembly(key)||fixedFieldNote(key)||fixedTermReview(key)||fixedFormula(key)||fixedExample(key)||fixedPractice(key)||fixedCheck(key)||fixedRecall(key)||fixedDraft(key)||key.startsWith('submit:')||key.startsWith('coursegrade:')||
  /^coursework:[a-z][a-z0-9-]{1,28}:(?:0[1-9]|1[0-4]):lab-[a-f0-9]{12}-release[12]$/.test(key)
export function newer(next:Entry,old?:Entry){
  if(!old)return true
  if(next.rev===old.rev)return false
  // One signed, immutable hand-in per exam. A server-acknowledged result
  // supersedes any speculative draft at synchronization time.
  const order=next.at-old.at || (next.rev>old.rev?1:-1)
  return handInRecord(next.key)?order<0:order>0
}
export const maxArchiveBytes=32e6
const maxArchiveRecords=35000

// Reopening an expired draft can create an automatic submission. Keep
// an existing receipt with its draft, even across a file boundary.
export const isReport=(entry:Entry)=>/^(submit|coursegrade):/.test(entry.key)
function* groups(entries:Entry[]){
  const pairs=new Map<string,Entry>()
  for(const e of entries)if(/^(sheet|submit|coursepaper|coursegrade):/.test(e.key))pairs.set(e.key,e)
  for(const e of entries){
    if(!pairs.has(e.key)){yield [e];continue}
    const split=e.key.indexOf(':'),prefix=e.key.slice(0,split),suffix=e.key.slice(split)
    const other=prefix==='sheet'?'submit':prefix==='submit'?'sheet':prefix==='coursepaper'?'coursegrade':'coursepaper'
    const pair=pairs.get(other+suffix)
    if(!pair)yield [e]
    else if(isReport(e))yield [e,pair]
  }
}

/** A guest can study for years without a server quota. Keep every file
 * readable by the original v2 importer. Count the UTF-8 bytes of each
 * whole entry, its comma and the archive envelope, including the date. */
export function archiveParts(copy:Archive):Archive[]{
  const encoder=new TextEncoder()
  const bytes=(x:unknown)=>encoder.encode(JSON.stringify(x)).byteLength
  const envelope=bytes({...copy,entries:[]})
  const parts:Archive[]=[]
  let entries:Entry[]=[],size=envelope
  for(const group of groups(copy.entries)){
    const n=group.reduce((sum,entry)=>sum+bytes(entry),group.length-1)
    if(entries.length+group.length>maxArchiveRecords||size+n+(entries.length?1:0)>maxArchiveBytes){
      parts.push({...copy,entries})
      entries=[];size=envelope
    }
    size+=n+(entries.length?1:0)
    entries.push(...group)
  }
  if(!parts.length)return [copy]
  parts.push({...copy,entries})
  return parts
}
export function parseArchive(text:string):Entry[]{
  if(text.length>maxArchiveBytes)throw Error('This file is larger than 32 MB. Select one workshop export at a time.')
  const data=JSON.parse(text)
  if(data?.app!=='mechanical-mastery'||![1,2].includes(data.schema)||!Array.isArray(data.entries))throw Error('Select a Mechanical Mastery progress export.')
  const entries:Entry[]=data.schema===1?data.entries.map((r:Entry,i:number)=>({...r,rev:r.rev||'v1-'+i+'-'+r.at})):data.entries
  if(entries.length>maxArchiveRecords)throw Error('This file has more than 35,000 records. Import one part at a time.')
  if(!entries.every(transferable))throw Error('Some records are incomplete. The copy on this device has not changed.')
  return entries
}
