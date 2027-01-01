import {createHash} from 'node:crypto'
import type {Entry} from '../src/core/records.js'
import {handInRecord,newer,transferable} from '../src/core/records.js'
import type {SyncResult} from '../src/account/protocol.js'
import {batchLimit,maxBody} from '../src/account/protocol.js'
import {snapshotParts,snapshotText} from '../src/account/snapshot.js'

export class Failure extends Error{
  constructor(public status:number,message:string,public code:string='invalid'){super(message)}
}
export type Journal={id:string,revision:number,entries:{revision:number,entry:Entry}[]}
export type SyncRequest={account:string,cursor:number,changes:Entry[],readAhead?:boolean,snapshot?:string}
// A cold pull reads the complete account once per page. Only readers that
// split incoming work into smaller local writes request these larger pages.
const readLimit=4096
export const conflict=()=>new Failure(409,'This workspace changed during the request. Check the active account before retrying.','account-changed')
export function validateBatch(payload:Record<string,unknown>):SyncRequest{
  const {account,cursor,changes}=payload
  if(typeof account!=='string'||!Number.isSafeInteger(cursor)||Number(cursor)<0||!Array.isArray(changes)||
    changes.length>batchLimit||!changes.every(transferable)||new Set(changes.map(e=>e.key)).size!==changes.length){
    throw new Failure(400,'Some changes couldn’t be verified. Export the local copy before retrying.','invalid-changes')
  }
  const request:SyncRequest={account,cursor:Number(cursor),changes}
  if(payload.readAhead===true&&!changes.length)request.readAhead=true
  if(cursor===0&&(request.readAhead||changes.length)&&typeof payload.snapshot==='string'&&/^[a-f0-9]{64}$/.test(payload.snapshot)){
    request.snapshot=payload.snapshot
  }
  return request
}
const hash=(text:string)=>createHash('sha256').update(text).digest('hex')
/** The first submission accepted by the store wins. For the other keys,
 * the latest edit time wins with a stable revision tie break. Each saved
 * event has its own key. Pagination is by server revision, never device time. */
export function synchronize(db:Journal,request:SyncRequest):{changed:boolean,result:SyncResult}{
  if(request.account!==db.id||request.cursor>db.revision)throw conflict()
  const initial=db.revision
  const extended=request.readAhead===true&&!request.changes.length
  const limit=extended?readLimit:batchLimit
  const rows=new Map(request.changes.length?db.entries.map(row=>[row.entry.key,row] as const):[])
  const acknowledged:SyncResult['acknowledged']=[]
  const conflicts=new Map<string,Entry>()
  for(const entry of request.changes){
    const old=rows.get(entry.key)?.entry
    if(old&&old.rev===entry.rev){
      acknowledged.push({key:entry.key,rev:entry.rev})
      continue
    }
    if(old&&(handInRecord(old.key)||!newer(entry,old))){
      conflicts.set(old.key,old)
      continue
    }
    const revision=++db.revision
    rows.set(entry.key,{revision,entry})
    acknowledged.push({key:entry.key,rev:entry.rev})
  }
  const changed=initial!==db.revision
  if(changed)db.entries=[...rows.values()].sort((a,b)=>a.revision-b.revision)
  // Compare the whole authenticated document after applying the usual
  // submission and conflict rules. Even an exact match must acknowledge
  // each upload and pass through the caller's conditional write.
  if(request.cursor===0&&request.snapshot&&!conflicts.size&&(extended||request.changes.length)&&db.entries.length>batchLimit){
    const parts=Array.from(snapshotParts(db.entries.map(row=>row.entry)),hash)
    if(hash(snapshotText(db.id,parts))===request.snapshot){
      return {changed,result:{account:db.id,cursor:db.revision,more:false,changes:[],acknowledged}}
    }
  }
  const accepted=new Map(acknowledged.map(a=>[a.key,a.rev]))
  const outgoing:Entry[]=[]
  let size=0,cursor=request.cursor,more=false
  // Include acknowledged copies that lost a race even if the client has
  // advanced beyond them, e.g. when an offline device resubmits a test.
  for(const e of conflicts.values()){
    const n=Buffer.byteLength(JSON.stringify(e))
    if(size+n>2_600_000){more=true;break}
    size+=n;outgoing.push(e)
  }
  for(const {revision,entry} of db.entries){
    if(revision<=cursor)continue
    if(accepted.get(entry.key)===entry.rev||conflicts.has(entry.key)){cursor=revision;continue}
    const n=Buffer.byteLength(JSON.stringify(entry))
    // Count commas and reserve space for the account ID, cursor and empty
    // acknowledgement list. Always allow a single previously valid entry.
    const full=extended&&outgoing.length>0&&size+n+outgoing.length+256>maxBody
    if(outgoing.length>=limit||full||size+n>2_600_000){more=true;break}
    outgoing.push(entry);size+=n;cursor=revision
  }
  if(!more)cursor=db.revision
  return {changed,result:{account:db.id,cursor,more,changes:outgoing,acknowledged}}
}
