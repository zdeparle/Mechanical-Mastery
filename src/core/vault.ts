import {clearLocalFiles} from './localFiles'
import {useCallback,useSyncExternalStore} from 'react'
import type {Dispatch,SetStateAction} from 'react'
import {handInRecord,isReport,newer,transferable,validKey} from './records'
import {decodeJournal,hold,incoming,isHeld,rescueCopy,storedRow,type Held,type Stored} from './localRecords'
import type {Entry,Archive} from './records'

const namespace='mechanical-mastery-v2', fallback='mm2:journal:', scopeKey='mm2:scope'
const missingCopy='Autosave failed. Some work is in this tab only. Export your progress before leaving the page.'
const clock=()=>Date.now()
// Only a server reply can settle a hand-in in an account. An earlier
// timestamp on a phone or in an export does not undo that receipt.
const settledHandIn=(scope:string,key:string,pending:boolean)=>scope!=='guest'&&!pending&&handInRecord(key)
export const uid=():string=>globalThis.crypto?.randomUUID?.()??clock().toString(36)+'-'+Math.random().toString(36).slice(2)
// A restored tab can stay open for weeks. A later study day gets its own
// session even without a navigation or reload. Elapsed time is checked
// separately by the retention rule.
const tabSession=uid()
export const sessionId=(day:number)=>tabSession+'-day-'+day
const storage={
  get(key:string){try{return localStorage.getItem(key)}catch{return null}},
  set(key:string,data:string){try{localStorage.setItem(key,data);return true}catch{return false}},
  remove(key:string){try{localStorage.removeItem(key)}catch{/* Storage may be disabled. */}},
  scan(prefix:string){const rr:string[]=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k?.startsWith(prefix))rr.push(k)}}catch{/* IDB may still work. */}return rr}
}
type Subscriber=()=>void
type ReadyWrite={row:Stored,journal:string,backup:string,saved:boolean}
type WriteGroup={rows:ReadyWrite[],paths:Set<string>,chars:number}
export type {Stored} from './localRecords'
const req=<T>(r:IDBRequest<T>)=>new Promise<T>((ok,fail)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error)})
function openDb(){
  return new Promise<IDBDatabase>((ok,fail)=>{
    const request=indexedDB.open(namespace,2)
    request.onupgradeneeded=()=>{
      const db=request.result
      if(!db.objectStoreNames.contains('entries'))db.createObjectStore('entries',{keyPath:'path'})
    }
    request.onsuccess=()=>ok(request.result)
    request.onblocked=()=>fail(Error('A copy of the workshop is open in an older tab.'))
    request.onerror=()=>fail(request.error)
  })
}
export class Vault{
  private records=new Map<string,Entry>()
  private held=new Map<string,Held>()
  // Only keep tokens for records with a deferred edit, such as a
  // playing experiment. Local changes to another control are mergeable.
  // A foreign revision, import or account switch cancels the old writer.
  private localEdits=new Map<string,symbol>()
  currentWriter(key:string){
    const token=this.localEdits.get(key)??Symbol()
    const scope=this.scope
    this.localEdits.set(key,token)
    return ()=>this.scope===scope&&this.localEdits.get(key)===token
  }
  get setAside(){return this.held.size}
  recovery(){return rescueCopy(this.scope,[...this.held.values()])}
  // Incompatible rows stay put. If a valid edit ever needs the same key,
  // preserve the old data on this device before writing its replacement.
  private retain(row:Held){
    this.held.set(row.source+':'+row.path,row)
  }
  private rememberError(source:Held['source'],path:string,raw:unknown){
    const saved=source==='journal'&&typeof raw==='string'?decodeJournal(raw):raw
    if(isHeld(this.scope,path,saved)){this.retain(saved);return}
    this.held.set(source+':'+path,hold(this.scope,uid(),source,path,raw))
  }
  private listeners=new Set<Subscriber>()
  private version=0
  private evidenceVersion=0
  private sheetVersion=0
  evidenceSnapshot=()=>this.evidenceVersion
  sheetSnapshot=()=>this.sheetVersion
  private resetIndex(){
    clearLocalFiles()
    this.unsaved.clear()
    if(this.problem===missingCopy)this.problem=''
    this.records.clear();this.pending.clear();this.held.clear();this.localEdits.clear()
    this.evidenceVersion++;this.sheetVersion++
  }
  private db?:IDBDatabase
  private channel?:BroadcastChannel
  private start?:Promise<void>
  private pending=new Set<string>()
  // A record is recoverable after either the journal write or the database
  // commit. This set tracks failures of both, separately from account sync.
  private unsaved=new Set<string>()
  get needsStorage(){return this.unsaved.size>0}
  private writes=new Set<Promise<void>>()
  private id=uid()
  scope='guest'
  problem=''
  onDirty?:()=>void
  onScope?:()=>void
  subscribe=(watch:Subscriber)=>{this.listeners.add(watch);return ()=>{this.listeners.delete(watch)}}
  notify=()=>{this.version++;this.listeners.forEach(f=>f())}
  snapshot=()=>this.version
  get<T>(key:string):T|undefined{return (this.records.get(key)?.value??undefined) as T|undefined}
  entry<T>(key:string){return this.records.get(key) as Entry<T>|undefined}
  hasPrefix(prefix:string){
    for(const [key,value] of this.records)if(key.startsWith(prefix)&&value.value!==null)return true
    return false
  }
  list<T>(prefix:string){
    return [...this.records.values()].filter(r=>r.value!==null&&r.key.startsWith(prefix)).sort((a,b)=>b.at-a.at) as Entry<T>[]
  }
  get dirty(){return this.pending.size}
  changes(){return [...this.pending].map(k=>this.records.get(k)!).filter(Boolean)}
  export():Archive{return {app:'mechanical-mastery',schema:2,exported:clock(),entries:[...this.records.values()]}}
  initialize(){return this.start??=this.init()}
  private async init(){
    try{this.db=await openDb();this.db.onversionchange=()=>this.db?.close()}catch{/* The small synchronous journal also supports private browser sessions. */}
    const remembered=storage.get(scopeKey)
    this.scope=remembered&&/^[a-f0-9]{32}$/.test(remembered)?remembered:'guest'
    await this.load(this.scope)
    if(!this.db&&!storage.set(scopeKey,this.scope))this.problem='Your browser has blocked storage. Export your work before closing this tab.'
    if(typeof BroadcastChannel!=='undefined'){
      this.channel=new BroadcastChannel(namespace)
      this.channel.onmessage=({data})=>{
        if(data?.id===this.id)return
        if(data?.switch){this.onScope?.();return}
        if(!incoming(this.scope,data))return
        if(this.accept(data.record,data.pending,data.authoritative))this.notify()
      }
    }
    window.addEventListener('storage',event=>{
      if(event.key===scopeKey&&event.newValue!==this.scope)this.onScope?.()
      const prefix=fallback+this.scope+'/'
      if(!event.key?.startsWith(prefix)||!event.newValue)return
      const data=decodeJournal(event.newValue)
      if(storedRow(this.scope,event.key.slice(fallback.length),data)&&this.accept(data.record,data.pending,data.authoritative))this.notify()
    })
    this.notify()
  }
  private async load(scope:string){
    this.resetIndex()
    const prefix=scope+'/'
    if(this.db){
      const tx=this.db.transaction('entries','readonly')
      const rows=await req<{path:string}[]>(tx.objectStore('entries').getAll(IDBKeyRange.bound(prefix,prefix+'\uffff')))
      if(this.scope!==scope)return
      for(const row of rows){
        if(typeof row?.path!=='string'||!row.path.startsWith(prefix))continue
        if(storedRow(scope,row.path,row))this.accept(row.record,row.pending)
        else this.rememberError('database',row.path,row)
      }
    }
    for(const key of storage.scan(fallback+prefix)){
      const raw=storage.get(key)
      if(raw===null)continue
      const path=key.slice(fallback.length)
      const row=decodeJournal(raw)
      if(!storedRow(scope,path,row)){this.rememberError('journal',path,raw);continue}
      if(this.accept(row.record,row.pending,row.authoritative)&&this.db)this.persist(row.record,row.pending,row.authoritative,false)
    }
  }
  /** Read through after acquiring a cross-tab lock. Delivery of the previous
   * writer’s broadcast can lag behind its completed database transaction. */
  async refreshDraft(key:string){
    if(!/^(agenda|sheet):/.test(key)||!validKey(key))throw Error('Invalid draft key.')
    const scope=this.scope,path=scope+'/'+key
    const row=this.db?await req<unknown>(this.db.transaction('entries','readonly').objectStore('entries').get(path)):undefined
    if(this.scope!==scope)return
    const journal=decodeJournal(storage.get(fallback+path))
    let changed=false
    for(const value of [row,journal]){
      if(storedRow(scope,path,value)&&this.accept(value.record,value.pending))changed=true
    }
    if(changed)this.notify()
  }
  async switchTo(scope:string,forgetPrevious:boolean|'synced'=false){
    if(!/^(guest|[A-Za-z0-9_-]{10,80})$/.test(scope))throw Error('Invalid profile')
    await this.flush()
    const prev=this.scope
    const cleared=forgetPrevious&&prev!=='guest'?await this.clear(prev,false,forgetPrevious==='synced'):false
    this.scope=scope;storage.set(scopeKey,scope);await this.load(scope)
    this.channel?.postMessage({id:this.id,switch:true});this.notify()
    return cleared
  }
  async clear(scope=this.scope,announce=true,onlySynced=false){
    await this.flush()
    const prefix=scope+'/'
    // A second tab can save while sign-out is in flight. Keep that
    // account's local copy if a change is still waiting for the server.
    const waiting=()=>onlySynced&&(this.scope===scope&&this.dirty>0||storage.scan(fallback+prefix).some(key=>{
      const row=decodeJournal(storage.get(key))
      return storedRow(scope,key.slice(fallback.length),row)&&row.pending
    }))
    if(waiting())return false
    if(this.db){
      const tx=this.db.transaction('entries','readwrite')
      const cleared=await new Promise<boolean>((resolve,reject)=>{
        const store=tx.objectStore('entries')
        const range=IDBKeyRange.bound(prefix,prefix+'\uffff')
        let erased=false
        const erase=()=>{store.delete(range);erased=true}
        tx.oncomplete=()=>resolve(erased)
        tx.onabort=tx.onerror=()=>reject(tx.error)
        if(!onlySynced){erase();return}
        // Read and delete in one transaction. Broadcasts can arrive after
        // the other tab's database write has already committed.
        const check=store.getAll(range)
        check.onsuccess=()=>{if(!waiting()&&!check.result.some(row=>row?.pending===true))erase()}
      })
      if(!cleared||waiting())return false
    }
    for(const key of storage.scan(fallback+prefix))storage.remove(key)
    if(scope===this.scope){
      this.resetIndex()
      if(announce){this.notify();this.channel?.postMessage({id:this.id,switch:true})}
    }
    return true
  }
  private accept(e:Entry,pending:boolean,authoritative=false,local=false){
    const old=this.records.get(e.key)
    if(old&&pending&&settledHandIn(this.scope,e.key,this.pending.has(e.key)))return false
    const ack=old?.rev===e.rev&&!pending&&this.pending.has(e.key)
    if(!ack&&!newer(e,old)&&!(authoritative&&handInRecord(e.key)&&e.rev!==old?.rev))return false
    this.records.set(e.key,e)
    if(e.rev!==old?.rev){
      if(!local)this.localEdits.delete(e.key)
      if(/^(answer|submit|seen):/.test(e.key))this.evidenceVersion++
      if(/^(sheet|submit|coursegrade|coursepaper):/.test(e.key))this.sheetVersion++
    }
    if(pending)this.pending.add(e.key);else this.pending.delete(e.key)
    return true
  }
  private durability(scope:string,e:Entry,saved:boolean){
    if(this.scope!==scope||this.records.get(e.key)?.rev!==e.rev)return
    if(saved){
      if(!this.unsaved.delete(e.key)||this.unsaved.size)return
      if(this.problem===missingCopy)this.problem=''
    }else{
      this.unsaved.add(e.key)
      if(this.problem===missingCopy)return
      this.problem=missingCopy
    }
    this.notify()
  }
  private persist(e:Entry,pending:boolean,authoritative=false,broadcast=true,batch?:WriteGroup){
    const scope=this.scope
    const row={path:scope+'/'+e.key,record:e,pending,authoritative}
    const journal=fallback+row.path
    const backup=JSON.stringify(row)
    const old=storage.get(journal)
    let protectedOld=true
    if(old!==null&&!storedRow(scope,row.path,decodeJournal(old))){
      const kept=hold(scope,uid(),'journal',row.path,old)
      protectedOld=storage.set(fallback+kept.path,JSON.stringify(kept))
      if(protectedOld){
        this.held.delete('journal:'+row.path)
        this.retain(kept)
      }
    }
    const saved=protectedOld&&storage.set(journal,backup)
    if(saved)this.durability(scope,e,true)
    if(broadcast)this.channel?.postMessage({id:this.id,scope,record:e,pending,authoritative})
    if(!this.db){
      if(!saved)this.durability(scope,e,false)
      return
    }
    const prepared={row,journal,backup,saved}
    if(!batch){this.commit(scope,[prepared]);return}
    // Queue distinct paths together. A second edit of the same path must
    // observe the first one's commit, exactly as it does with single edits.
    if(batch.rows.length&&(batch.rows.length>=128||batch.chars+backup.length>256000||batch.paths.has(row.path))){
      this.commit(scope,batch.rows)
      batch.rows=[];batch.paths.clear();batch.chars=0
    }
    batch.rows.push(prepared);batch.paths.add(row.path);batch.chars+=backup.length
  }
  private commit(scope:string,rows:ReadyWrite[]){
    const db=this.db!
    const apply=(group:ReadyWrite[])=>new Promise<void>((resolve,reject)=>{
      const tx=db.transaction('entries','readwrite')
      const st=tx.objectStore('entries')
      const kept:Held[]=[]
      tx.onabort=()=>reject(tx.error)
      tx.oncomplete=()=>{
        for(const {row,journal,backup,saved} of group){
          if(saved&&storage.get(journal)===backup)storage.remove(journal)
          if(!saved)this.durability(scope,row.record,true)
        }
        if(kept.length&&scope===this.scope){
          for(const restored of kept){
            this.held.delete('database:'+restored.original)
            this.retain(restored)
          }
          this.notify()
        }
        resolve()
      }
      for(const {row} of group){
        const read=st.get(row.path)
        read.onsuccess=()=>{
          const existing:unknown=read.result
          const {record:e,pending,authoritative}=row
          if(existing===undefined)st.put(row)
          else if(!storedRow(scope,row.path,existing)){
            // The original and its replacement share a transaction.
            const copy=hold(scope,uid(),'database',row.path,existing)
            kept.push(copy)
            st.add(copy)
            st.put(row)
          }else{
            const settled=settledHandIn(scope,e.key,existing.pending)
            if(!(pending&&settled)&&(newer(e,existing.record)||(existing.record.rev===e.rev&&!pending)||(authoritative&&handInRecord(e.key))))st.put(row)
            else if(scope===this.scope&&this.accept(existing.record,existing.pending,settled))this.notify()
          }
        }
      }
    })
    const failed=({row,saved}:ReadyWrite)=>{
      if(!saved)this.durability(scope,row.record,false)
    }
    // Keep a single storage failure local to that row. Do not rewrite or
    // rebroadcast journals when retrying the rolled-back transaction.
    const write=apply(rows).catch(async()=>{
      if(rows.length===1){failed(rows[0]);return}
      await Promise.all(rows.map(item=>{
        const {record}=item.row
        if(scope!==this.scope||this.entry(record.key)?.rev!==record.rev)return
        return apply([item]).catch(()=>failed(item))
      }))
    })
    this.writes.add(write);void write.finally(()=>this.writes.delete(write))
  }
  async flush(){await Promise.all([...this.writes])}
  async retryStorage(){
    for(const key of this.unsaved){
      const e=this.records.get(key)
      if(e)this.persist(e,this.pending.has(key),settledHandIn(this.scope,key,this.pending.has(key)),false)
    }
    await this.flush()
  }
  put<T>(key:string,value:T){
    if(!validKey(key))throw Error('Invalid workshop record.')
    const prev=this.records.get(key)
    if(handInRecord(key)&&prev)return false
    const e={key,rev:uid(),at:Math.max(clock(),(prev?.at??0)+1),value}
    const pending=this.scope!=='guest'
    if(!transferable(e)){
      const message='This edit could not be saved. Your previous entry is still available. Check the values or export your work.'
      if(this.problem!==message){this.problem=message;this.notify()}
      return false
    }
    if(!this.accept(e,pending,false,true))return false
    this.persist(e,pending);this.notify()
    if(pending)this.onDirty?.()
    return true
  }
  /** Bound the in-flight journal during a large restore. A page can be
   * retried safely after interruption because each record keeps its revision. */
  async restore(entries:Entry[]){
    const scope=this.scope
    // Earlier exports can place an expired draft before its submission.
    // Install original reports before timers can observe a partial restore.
    const reports=entries.filter(isReport)
    entries=[...reports,...entries.filter(e=>!isReport(e))]
    let count=0
    for(let i=0;i<entries.length;){
      const first=i
      let bytes=0
      // Wait for all receipts to commit before attempting any drafts.
      // A failed receipt and a successful draft in the same batch would
      // otherwise permit an automatic regrade after a restart.
      const end=Math.min(first+128,first<reports.length?reports.length:entries.length)
      while(i<end&&bytes<800000)bytes+=JSON.stringify(entries[i++]).length
      const page=entries.slice(first,i)
      count+=this.merge(page,false,true)
      await this.flush()
      if(scope!==this.scope||page.some(e=>this.unsaved.has(e.key)))throw Error('Restore interrupted.')
    }
    return count
  }
  merge(entries:Entry[],server=false,repair=false){
    let count=0
    const pending=!server&&this.scope!=='guest'
    const batch:WriteGroup={rows:[],paths:new Set(),chars:0}
    for(const e of entries){
      if(!transferable(e))continue
      if(!this.accept(e,pending,server)){
        if(!repair)continue
        // A second import may repeat an edit that survived only in memory.
        // Retry the local value without changing the winning revision.
        const current=this.unsaved.has(e.key)&&this.records.get(e.key)
        if(!current||current.rev!==e.rev)continue
        const waiting=this.pending.has(e.key)
        this.persist(current,waiting,settledHandIn(this.scope,e.key,waiting),false,batch)
        count++
        continue
      }
      this.persist(e,pending,server,true,batch);count++
    }
    if(batch.rows.length)this.commit(this.scope,batch.rows)
    if(count){this.notify();if(pending)this.onDirty?.()}
    return count
  }
}
export const vault=new Vault()
export function useVault(){useSyncExternalStore(vault.subscribe,vault.snapshot,vault.snapshot);return vault}
export function useSaved<T>(key:string,initial:T):[T,Dispatch<SetStateAction<T>>]{
  const current=useSyncExternalStore(vault.subscribe,()=>vault.entry<T>(key),()=>undefined)
  const set=useCallback((value:SetStateAction<T>)=>{
    const prev=vault.get<T>(key)??initial
    vault.put(key,typeof value==='function'?(value as (v:T)=>T)(prev):value)
  },[key,initial])
  return [current?.value??initial,set]
}

export type Prefs={theme:'paper'|'dark'|'system',sound:boolean,motion:'system'|'reduced',celebrate:boolean,streaks:boolean,reminders:boolean,detail:'auto'|'light'|'diagram',captions:boolean,continuous:boolean,read:boolean,speed:number,hand:'left'|'right'}
export const defaults:Prefs={theme:'paper',sound:false,motion:'system',celebrate:true,streaks:false,reminders:true,detail:'auto',captions:true,continuous:false,read:false,speed:1,hand:'right'}
export function usePrefs(){
  const [prefs,set]=useSaved<Prefs>('preferences',defaults)
  return [{...defaults,...prefs},(change:Partial<Prefs>)=>set(p=>({...defaults,...p,...change}))] as const
}
export function useMedia(query:string){
  const watch=useCallback((fn:()=>void)=>{
    const m=matchMedia(query);m.addEventListener('change',fn);return ()=>m.removeEventListener('change',fn)
  },[query])
  return useSyncExternalStore(watch,()=>matchMedia(query).matches,()=>false)
}
export function useReduced(){
  const [prefs]=usePrefs()
  const pref=useMedia('(prefers-reduced-motion: reduce)')
  return prefs.motion==='reduced'||pref
}
