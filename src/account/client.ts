import {useSyncExternalStore} from 'react'
import {vault} from '../core/vault'
import {transferable} from '../core/records'
import type {Entry} from '../core/records'
import {batchLimit,maxBody,nameRule} from './protocol'
import {localSnapshot} from './snapshot'
import type {User,PublicState,Recovery,SyncResult,AccountMode} from './protocol'

export class AccountError extends Error{
  constructor(message:string,public code='offline'){super(message)}
}
export type StartAction='register'|'login'|'recover'
export type Identity={handle:string,password:string,recovery?:string}
type State={
  mode:AccountMode|'loading'
  user:User|null
  syncing:boolean
  status:string
  last:number
  issue:string
  recovery:string
  connected:boolean
}
const profileKey='mm2:identity'
const logoutKey='mm2:signout'
const offline='You’re offline. Your work will stay on this device until it can sync.'
function read(key:string){
  try{return localStorage.getItem(key)}catch{return null}
}
function keep(key:string,value?:string){
  try{if(value===undefined)localStorage.removeItem(key);else localStorage.setItem(key,value)}catch{/* IDB is still the source for work. */}
}
function offlineIdentity():{user:User,mode:AccountMode,last:number}|null{
  try{
    const a=JSON.parse(read(profileKey)??'null')
    if(a?.user?.id!==vault.scope||vault.scope==='guest'||!Number.isSafeInteger(a.user.expires)||a.user.expires<=Date.now()||
      typeof a.user.handle!=='string'||!nameRule.test(a.user.handle)||!['local','private'].includes(a.mode))return null
    return {user:a.user,mode:a.mode,last:Number.isSafeInteger(a.last)&&a.last>0&&a.last<8e15?a.last:0}
  }catch{return null}
}
const size=(v:unknown)=>new TextEncoder().encode(JSON.stringify(v)).byteLength
export function portion(entries:Entry[]){
  let bytes=0
  const batch:Entry[]=[]
  for(const e of entries){
    if(!transferable(e))throw new AccountError('A local entry needs attention before it can sync. Export your work to keep a copy.','invalid')
    bytes+=size(e)+1
    if(bytes>maxBody-1024||batch.length>=batchLimit)break
    batch.push(e)
  }
  if(!batch.length&&entries.length)throw new AccountError('This saved entry is too large to sync. Export your work for safekeeping.','invalid')
  return batch
}
export async function send<T>(body?:Record<string,unknown>):Promise<T>{
  const cancel=new AbortController()
  const timeout=setTimeout(()=>cancel.abort(),25000)
  try{
    const res=await fetch('/api/workspace',{method:body?'POST':'GET',cache:'no-store',credentials:'same-origin',
      redirect:'error',referrerPolicy:'no-referrer',signal:cancel.signal,
      ...(body?{headers:{'Content-Type':'application/json','X-Workshop-Request':'1'},body:JSON.stringify(body)}:{})})
    if(!res.headers.get('content-type')?.includes('application/json'))throw new AccountError('Account storage is unavailable here. Guest work still saves in your browser.','configuration')
    const data=await res.json()
    if(!res.ok)throw new AccountError(typeof data?.error==='string'?data.error:'Unable to sync right now.',data?.code)
    return data as T
  }catch(e){
    if(e instanceof AccountError)throw e
    throw new AccountError(navigator.onLine?'The sync service couldn’t be reached. Your work is saved locally.':offline)
  }finally{clearTimeout(timeout)}
}
const initial:State={mode:'loading',user:null,syncing:false,status:'',last:0,issue:'',recovery:'',connected:true}
class Session {
  private state:State=initial
  private watchers=new Set<()=>void>()
  private cursor=0
  private smallReads=false
  private registered=false
  private timer=0
  private inFlight?:Promise<boolean>
  private connecting?:Promise<void>
  private confirmed=''
  private tabChange=false
  private retries=0
  private lastTry=0
  subscribe=(fn:()=>void)=>{this.watchers.add(fn);return ()=>{this.watchers.delete(fn)}}
  snapshot=()=>this.state
  private patch(update:Partial<State>){
    this.state={...this.state,...update}
    this.watchers.forEach(fn=>fn())
  }
  private saveProfile(){
    const {user,mode,last}=this.state
    keep(profileKey,user?JSON.stringify({user,mode,last}):undefined)
  }
  initialize(){
    if(this.registered)return
    this.registered=true
    vault.onDirty=()=>this.schedule()
    vault.onScope=()=>{
      // A change of identity in another tab must rebuild the page in the
      // correct scope. Never forward the previous tab's edits to that user.
      if(this.tabChange)return
      this.tabChange=true
      this.patch({user:null,recovery:''})
      void vault.flush().finally(()=>location.reload())
    }
    // Firefox can change navigator.onLine without dispatching 'online'
    // after an offline reload. Check the local flag for a bounded period
    // and again on return or interaction. No interval or network probes.
    const delays=[1000,3000,6000,12000,12000]
    let hintTimer=0
    const reconnect=()=>{
      clearTimeout(hintTimer)
      if(this.tabChange||this.state.connected||this.connecting)return
      if(this.state.user||read(logoutKey)||this.state.mode==='unavailable')void this.discover(true)
      else this.patch({connected:true})
    }
    const check=(step=0)=>{
      clearTimeout(hintTimer)
      if(this.tabChange||this.state.connected||document.hidden)return
      if(navigator.onLine){reconnect();return}
      if(step<delays.length)hintTimer=window.setTimeout(()=>check(step+1),delays[step])
    }
    const resume=()=>{if(!this.state.connected)check()}
    window.addEventListener('online',reconnect)
    window.addEventListener('offline',()=>{
      clearTimeout(this.timer)
      this.confirmed=''
      this.patch({connected:false})
      check()
    })
    window.addEventListener('focus',resume)
    window.addEventListener('pageshow',resume)
    window.addEventListener('pointerdown',resume)
    window.addEventListener('keydown',resume)
    document.addEventListener('visibilitychange',()=>{
      if(!this.state.connected){check();return}
      // An idle guest never polls the server. Active profiles pull on return.
      if(!this.state.user||!navigator.onLine)return
      if(document.hidden&&vault.dirty&&Date.now()-this.lastTry>=45000)void this.transfer()
      else if(!document.hidden&&Date.now()-this.lastTry>=120000)void this.transfer()
    })
    const persisted=offlineIdentity()
    // When online, confirm the cookie before displaying cached personal work.
    // A browser with a cleared or expired session must open the guest desk.
    if(persisted&&!navigator.onLine&&!read(logoutKey)){
      this.patch({...persisted,connected:false})
      check()
      return
    }
    this.patch({connected:navigator.onLine})
    if(!this.state.connected)check()
    if(read(logoutKey)||vault.scope!=='guest'||read(profileKey))void this.discover()
  }
  async discover(force=false){
    if(this.connecting)return this.connecting
    if(!force&&this.state.mode!=='loading')return
    // A cached profile is enough to work offline, never to send records.
    // This also holds for edits or visibility changes during a slow GET.
    this.confirmed=''
    this.patch({syncing:true,issue:''})
    this.connecting=this.identify(force).finally(()=>{
      this.connecting=undefined
      if(this.state.syncing&&!this.inFlight)this.patch({syncing:false})
    })
    return this.connecting
  }
  private async identify(force:boolean){
    const scope=vault.scope
    const pending=read(logoutKey)
    try{
      if(!force&&!navigator.onLine)throw new AccountError(offline)
      if(pending){
        try{await send({action:'logout',account:pending})}
        catch(e){if(!(e instanceof AccountError&&['expired','account-changed'].includes(e.code)))throw e}
        keep(logoutKey)
      }
      const {mode,user}=await send<PublicState>()
      if(this.tabChange||vault.scope!==scope)return
      if(user&&(scope==='guest'||scope===user.id)){
        await this.activate(user,mode)
        await this.transfer()
      }else{
        const lost=vault.scope!=='guest'
        if(lost)await this.detach(false)
        this.patch({mode,user:null,connected:true,status:'',issue:lost?'Sign in to reopen this account. Its unsynced work remains in this browser.':''})
      }
    }catch(e){
      if(this.tabChange||vault.scope!==scope)return
      const local=offlineIdentity()
      if(!local&&vault.scope!=='guest')await this.detach(false)
      this.patch({mode:local?.mode??'unavailable',user:local?.user??null,issue:e instanceof Error?e.message:offline,
        connected:navigator.onLine,...(force&&!navigator.onLine?{status:'The account service didn’t respond. Your work is still on this device.'}:{})})
    }
  }
  private async activate(user:User,mode:AccountMode,code=''){
    if(vault.scope!==user.id){await vault.switchTo(user.id);this.cursor=0;this.smallReads=false}
    const same=this.state.user?.id===user.id
    const last=same?this.state.last:offlineIdentity()?.last??0
    this.confirmed=user.id
    this.patch({user,mode,last,status:'',issue:'',connected:true,recovery:code||(same?this.state.recovery:'')})
    this.saveProfile()
  }
  private async detach(purge:boolean|'synced'){
    clearTimeout(this.timer)
    this.confirmed=''
    this.cursor=0
    this.retries=0
    keep(profileKey)
    const cleared=vault.scope!=='guest'&&await vault.switchTo('guest',purge)
    this.patch({...initial,mode:this.state.mode,connected:navigator.onLine})
    return cleared
  }
  private configured():AccountMode{
    if(this.state.mode==='loading'||this.state.mode==='unavailable')throw new AccountError('Wait for account storage to connect before continuing.')
    return this.state.mode
  }
  async enter(action:StartAction,data:Identity,merge:boolean){
    await this.connecting
    if(this.state.user||vault.scope!=='guest')throw new AccountError('Check the active profile before signing in.','profile')
    if(read(logoutKey))throw new AccountError('Reconnect to finish signing out before switching accounts.')
    const {user,code}=await send<Recovery>({action,...data})
    const guest=merge?vault.export().entries.filter(e=>e.value!==null):[]
    await this.activate(user,this.configured(),code)
    if(guest.length)vault.merge(guest)
    await this.transfer()
  }
  async rotate(password:string){
    if(!this.state.user)return
    const data=await send<Recovery>({action:'rotate',account:this.state.user.id,password})
    await this.activate(data.user,this.configured(),data.code)
  }
  dismissRecovery(){this.patch({recovery:''})}
  async remove(password:string){
    const target=this.state.user
    if(!target||target.id!==vault.scope)return
    await this.inFlight
    if(target.id!==vault.scope)throw new AccountError('Check which profile is open and try again.')
    await send({action:'delete',account:target.id,password})
    await this.detach(true)
    this.patch({status:'Account deleted. Your separate guest workspace is open.'})
  }
  async leave(keepOffline=false,acceptLoss=false){
    const id=this.state.user?.id
    if(!id||id!==vault.scope)return
    await this.inFlight
    if(id!==vault.scope)return
    if(vault.dirty&&!keepOffline&&(!await this.sync()||vault.dirty))throw new AccountError('Some work is still local. Sync first, or choose to keep a local copy.')
    await vault.flush()
    if(keepOffline&&vault.needsStorage)await vault.retryStorage()
    if(id!==vault.scope)return
    const missing=keepOffline&&vault.needsStorage
    if(missing&&!acceptLoss)throw new AccountError('Some edits are in this tab only. Export your work before leaving.')
    try{
      if(!this.state.connected)throw new AccountError(offline)
      await send({action:'logout',account:id})
    }catch(e){
      if(!(e instanceof AccountError&&e.code==='expired')){
        if(!keepOffline)throw e
        keep(logoutKey,id)
      }
    }
    const cleared=await this.detach(keepOffline?false:'synced')
    this.patch({status:cleared?'Signed out. Account data was cleared from this browser.':
      missing?'Guest mode. Some edits could not be saved here. Sign back in to reopen saved work or import your export.':
      keepOffline?'Guest mode. Account work stays in this browser. Sign back in to reopen it.':
        'Signed out. A change was still waiting to sync, so the account copy stayed in this browser. Sign back in to sync it before clearing this device.'})
  }
  private schedule(){
    if(!this.confirmed||!this.state.user||!this.state.connected||!navigator.onLine)return
    clearTimeout(this.timer)
    // Idle edits coalesce. One upload can include many note edits or control changes.
    const ms=Math.max(15000,this.lastTry+90000-Date.now())
    this.timer=window.setTimeout(()=>void this.transfer(),ms)
  }
  async sync(){
    const id=this.state.user?.id
    if(!id||id!==vault.scope||this.tabChange)return false
    // A deliberate retry may succeed even while the browser reports
    // offline. Confirm the session before sending any pending records.
    if(this.connecting||this.confirmed!==id||!this.state.connected||!navigator.onLine||this.state.issue){
      await this.discover(true)
      return this.state.user?.id===id&&this.state.connected&&!this.state.issue
    }
    return this.transfer()
  }
  private async transfer(){
    if(this.inFlight)return this.inFlight
    if(!this.state.connected||!this.state.user||this.state.user.id!==vault.scope||this.confirmed!==vault.scope)return false
    clearTimeout(this.timer)
    this.inFlight=this.exchange(this.state.user.id).finally(()=>{this.inFlight=undefined})
    return this.inFlight
  }
  private async exchange(account:string){
    this.lastTry=Date.now()
    this.patch({syncing:true,issue:''})
    const current=()=>account===vault.scope&&this.confirmed===account&&!this.tabChange
    let readAhead=false
    try{
      if(vault.needsStorage)await vault.retryStorage()
      let pages=0,more=true
      while(more&&++pages<=150){
        if(!current())return false
        const changes=portion(vault.changes())
        readAhead=!changes.length&&!this.smallReads
        let snapshot:string|undefined
        // Compare only when this request covers every pending change. An
        // offline edit can be acknowledged without downloading the rest.
        if(!this.smallReads&&this.cursor===0&&!vault.needsStorage&&vault.dirty===changes.length){
          const entries=vault.export().entries
          if(entries.length>batchLimit){
            const revision=vault.snapshot()
            const check=await localSnapshot(account,entries)
            if(!current())return false
            if(revision===vault.snapshot())snapshot=check
          }
        }
        const result=await send<SyncResult>({action:'sync',account,cursor:this.cursor,changes,...(readAhead?{readAhead:true}:{}),snapshot})
        if(!current())return false
        if(account!==result.account||!Number.isSafeInteger(result.cursor)||result.cursor<this.cursor||
          !Array.isArray(result.changes)||!result.changes.every(transferable)||!Array.isArray(result.acknowledged))throw new AccountError('The sync response couldn’t be verified. Local records were kept.','invalid')
        // A local edit made during the round trip must stay pending.
        const ack=result.acknowledged.flatMap(({key,rev})=>{
          const e=vault.entry(key)
          return e?.rev===rev?[e]:[]
        })
        // Keep the same maximum number of in-flight local writes on a
        // large download. Commit its cursor only after the last batch.
        const incoming=[...result.changes,...ack]
        let offset=0
        do{
          const end=readAhead?offset+batchLimit:incoming.length
          vault.merge(incoming.slice(offset,end),true)
          await vault.flush()
          if(!current())return false
          if(vault.needsStorage)throw new AccountError('This browser could not keep a local copy. Export your work, check device storage and sync again.','storage-local')
          offset=end
        }while(offset<incoming.length)
        this.cursor=result.cursor
        more=result.more||changes.length>=batchLimit||vault.dirty>0&&changes.length>0&&vault.changes().some(e=>!changes.some(p=>p.key===e.key))
      }
      if(more)throw new AccountError('There’s more work to sync. Choose Sync now to continue.','pages')
      this.retries=0
      this.patch({last:Date.now(),issue:'',status:''})
      this.saveProfile()
      if(vault.dirty)this.schedule()
      return true
    }catch(e){
      if(account!==vault.scope)return false
      const problem=e instanceof AccountError?e:new AccountError('Your work stayed on this device. Check your connection and try again.')
      // Let a slow link or a browser that ran out of space resume from
      // the same cursor with the original pages. No extra retry timer.
      if(readAhead&&['offline','invalid','too-large','storage-local'].includes(problem.code))this.smallReads=true
      if(['expired','account-changed'].includes(problem.code)){
        await this.detach(false)
        this.patch({issue:problem.message})
      }else{
        this.patch({issue:problem.message,connected:navigator.onLine})
        if(navigator.onLine&&this.retries<4&&['offline','busy','unavailable','limited'].includes(problem.code)){
          const wait=problem.code==='limited'?600000:30000*(2**this.retries)
          this.retries++
          this.timer=window.setTimeout(()=>void this.transfer(),wait)
        }
      }
      return false
    }finally{this.patch({syncing:false})}
  }
}
export const accounts=new Session()
export function useAccount(){return useSyncExternalStore(accounts.subscribe,accounts.snapshot,accounts.snapshot)}
