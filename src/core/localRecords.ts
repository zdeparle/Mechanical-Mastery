import {transferable,type Entry} from './records'

/** Local database values, write-ahead journal entries and messages are
 * separate envelopes. Their contents obey the same rules as an export. */
export type Stored={path:string,record:Entry,pending:boolean,authoritative?:boolean}
type Message={id:string,scope:string,record:Entry,pending:boolean,authoritative?:boolean}
const dict=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v)
function workshopChange(v:Record<string,unknown>){
  return typeof v.pending==='boolean'&&(v.authoritative===undefined||typeof v.authoritative==='boolean')&&
    transferable(v.record)
}
export function storedRow(scope:string,path:string,v:unknown):v is Stored{
  try{
    return dict(v)&&v.path===path&&workshopChange(v)&&path===scope+'/'+(v.record as Entry).key
  }catch{return false}
}
export function incoming(scope:string,value:unknown):value is Message{
  try{
    return dict(value)&&value.scope===scope&&typeof value.id==='string'&&workshopChange(value)
  }catch{return false}
}
export function decodeJournal(source:string|null):unknown{
  if(!source)return
  try{return JSON.parse(source)}catch{return}
}

type Source='database'|'journal'
export type Held={path:string,format:'local-hold-1',source:Source,original:string,raw:unknown}
export const heldPrefix=(scope:string)=>scope+'/!held-'
export function isHeld(scope:string,path:string,v:unknown):v is Held{
  return path.startsWith(heldPrefix(scope))&&dict(v)&&v.path===path&&v.format==='local-hold-1'&&
    (v.source==='journal'||v.source==='database')&&typeof v.original==='string'&&
    v.original.startsWith(scope+'/')&&!v.original.startsWith(heldPrefix(scope))&&Object.hasOwn(v,'raw')
}
export function hold(scope:string,id:string,source:Source,original:string,raw:unknown):Held{
  if(!original.startsWith(scope+'/'))throw Error('That entry belongs to a different profile.')
  return {path:heldPrefix(scope)+id,format:'local-hold-1',source,original,raw}
}

/** A damaged value can still contain a private note. Never promote it to a
 * normal save, include a different profile's envelope, or render it as HTML.
 * A copy is local only and deliberately has a distinct file format. */
export function rescueCopy(scope:string,rows:Held[]){
  const entries:{source:Source,field:string,data:string}[]=[]
  let omitted=0
  for(const row of rows){
    if(!isHeld(scope,row.path,row)){omitted++;continue}
    try{
      const field=row.original.slice(scope.length+1)
      const value=row.source==='journal'&&typeof row.raw==='string'?decodeJournal(row.raw):row.raw
      if(dict(value)&&typeof value.path==='string'&&!value.path.startsWith(scope+'/')){omitted++;continue}
      const data=row.source==='journal'&&typeof row.raw==='string'?row.raw:JSON.stringify(row.raw)
      if(!data){omitted++;continue}
      entries.push({source:row.source,field,data})
    }catch{omitted++}
  }
  return {app:'mechanical-mastery-recovery',schema:1,exported:Date.now(),entries,omitted}
}
