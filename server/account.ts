import {createHash,randomBytes,scrypt,timingSafeEqual} from 'node:crypto'
import {gunzip,gzip} from 'node:zlib'
import {promisify} from 'node:util'
import {nameRule,nameHelp,passHelp,normalize,validCode,codeValue} from '../src/account/protocol.js'
import type {User,PublicState,Recovery,SyncResult} from '../src/account/protocol.js'
import {conflict,Failure,synchronize,validateBatch} from './sync.js'
import type {Journal} from './sync.js'
import type {Store} from './store.js'
import {transferable} from '../src/core/records.js'

const pack=promisify(gzip),unpack=promisify(gunzip)
const ttl=30*24*60*60*1000
const maxRaw=24*1024*1024
const maxStored=4*1024*1024
// A new session or a replacement key must still fit after a successful
// study update. Keep the existing hard bounds for every stored document.
const accountReserve=8192
const salt=()=>randomBytes(16).toString('hex')
const hash=(data:string)=>createHash('sha256').update(data).digest('hex')
const token=()=>randomBytes(32).toString('base64url')
const equal=(a:string,b:string)=>a.length===64&&b.length===64&&timingSafeEqual(Buffer.from(a),Buffer.from(b))
const denied=()=>new Failure(401,'Check the username and credentials.','credentials')
const ended=()=>new Failure(401,'Sign in again to continue syncing. Unsynced work stays on this device.','expired')
const retry=()=>new Failure(503,'Sync is busy. Your work is still on this device. Try again shortly.','busy')
const accountLimit=()=>new Failure(413,'This workspace has reached the sync storage limit. Export your work to keep a private copy.','storage')
export const sessionLifetime=ttl/1000
type Session={fingerprint:string,expires:number}
type Password={salt:string,digest:string}
type Account=Journal&{schema:1,handle:string,created:number,password:Password,recovery:string,sessions:Session[]}
type Payload=Record<string,unknown>
export type Operation={body:PublicState|Recovery|SyncResult|{ok:true},cookie?:string}
const newCode=()=>randomBytes(20).toString('hex').match(/.{5}/g)!.join('-')
const value=(s:unknown)=>typeof s==='string'?s:''
async function derive(pass:string,seed=salt()):Promise<Password>{
  const digest=await new Promise<Buffer>((ok,fail)=>scrypt(pass,Buffer.from(seed,'hex'),64,{
    N:131072,r:8,p:1,maxmem:160*1024*1024
  },(e,result)=>e?fail(e):ok(result)))
  return {salt:seed,digest:digest.toString('hex')}
}
async function authenticate(password:string,account?:Account){
  // Missing users still take the complete password verification path.
  const derived=await derive(password,account?.password.salt)
  if(!account||!timingSafeEqual(Buffer.from(derived.digest,'hex'),Buffer.from(account.password.digest,'hex')))throw denied()
}
function credentials(payload:Payload){
  const handle=normalize(value(payload.handle)),password=value(payload.password)
  if(!nameRule.test(handle))throw new Failure(400,nameHelp)
  if(password.length<12||password.length>128||!password.trim())throw new Failure(400,passHelp)
  return {handle,password}
}
function user(a:Account,expires:number):User{return {id:a.id,handle:a.handle,expires}}
function keyFor(handle:string){return hash('workspace/handle/'+handle)}
function openCookie(cookie:string){
  if(!/^[a-f0-9]{64}\.[a-zA-Z0-9_-]{43}$/.test(cookie))return null
  const [key,secret]=cookie.split('.')
  return {key,fingerprint:hash(secret)}
}
function check(a:Account|undefined,digest:string,now:number){
  const session=a?.sessions.find(s=>s.expires>now&&equal(s.fingerprint,digest))
  if(!a||!session)throw ended()
  return {a,session}
}
function issue(a:Account,time:number,code?:string):Operation{
  const secret=token(),expires=time+ttl
  a.sessions=[...a.sessions.filter(s=>s.expires>time).slice(-7),{fingerprint:hash(secret),expires}]
  return {body:{user:user(a,expires),...(code?{code}:{})},cookie:keyFor(a.handle)+'.'+secret}
}
type Footprint={raw:number,stored:number}
async function encode(a:Account,prior?:Footprint){
  // A previously accepted document can already be in the reserve. Allow
  // it to shrink over several updates without allowing new growth there.
  const rawLimit=prior?Math.max(maxRaw-accountReserve,prior.raw):maxRaw
  const storedLimit=prior?Math.max(maxStored-accountReserve,prior.stored):maxStored
  const bytes=Buffer.from(JSON.stringify(a))
  if(bytes.byteLength>rawLimit)throw accountLimit()
  let data=await pack(bytes,{level:6})
  if(data.byteLength>storedLimit&&!prior)data=await pack(bytes,{level:9})
  if(data.byteLength>storedLimit)throw accountLimit()
  return data
}
async function sessionDocument(a:Account){
  // Before the reserve, even a second login could exceed the limit.
  // Keep the newly issued session. Only retire an older session when
  // required to fit the unchanged study data, oldest first as in issue().
  for(;;){
    try{return await encode(a)}
    catch(e){
      if(!(e instanceof Failure)||e.code!=='storage'||a.sessions.length<2)throw e
      a.sessions.shift()
    }
  }
}
async function decode(bytes:Uint8Array,key:string){
  if(bytes.byteLength>maxStored)throw accountLimit()
  const raw=await unpack(bytes,{maxOutputLength:maxRaw})
  const a=JSON.parse(raw.toString('utf8'))
  if(a?.schema!==1||!nameRule.test(a.handle)||keyFor(a.handle)!==key||!/^[a-f0-9]{32}$/.test(a.id)||
    !Array.isArray(a.sessions)||!Array.isArray(a.entries)||!Number.isSafeInteger(a.revision)||
    !a.entries.every((x:Journal['entries'][number])=>Number.isSafeInteger(x?.revision)&&transferable(x.entry)))throw retry()
  return {account:a as Account,raw:raw.byteLength,stored:bytes.byteLength}
}
export class Accounts {
  private hashes=0
  constructor(private store:Store,private clock=Date.now){}
  private async expensive<T>(fn:()=>Promise<T>){
    if(this.hashes>=2)throw retry()
    this.hashes++
    try{return await fn()}finally{this.hashes--}
  }
  async status(cookie:string):Promise<Operation>{
    const credentials=openCookie(cookie)
    const missing:Operation={body:{mode:this.store.mode,user:null},...(cookie?{cookie:''}:{})}
    if(!credentials)return missing
    const cell=await this.store.read(credentials.key)
    if(!cell)return missing
    const {account:a}=await decode(cell.value,credentials.key)
    const session=a.sessions.find(s=>s.expires>this.clock()&&equal(s.fingerprint,credentials.fingerprint))
    return session?{body:{mode:this.store.mode,user:user(a,session.expires)}}:missing
  }
  async run(payload:Payload,cookie:string):Promise<Operation>{
    const action=value(payload.action)
    if(action==='register'||action==='login'||action==='recover'){
      const {handle,password}=credentials(payload)
      const key=keyFor(handle)
      const entered=value(payload.recovery)
      const isNew=action==='register'
      const creating=isNew||action==='recover'
      const code=creating?newCode():undefined
      if(action==='recover'&&!validCode(entered))throw denied()
      const pass=creating?await this.expensive(()=>derive(password)):undefined
      for(let attempt=0;attempt<4;attempt++){
        const cell=await this.store.read(key)
        const saved=cell?(await decode(cell.value,key)).account:undefined
        if(isNew&&saved)throw new Failure(409,'That username is unavailable. Choose a different one or sign in.','taken')
        if(action==='login')await this.expensive(()=>authenticate(password,saved))
        if(action==='recover'&&(!saved||!equal(saved.recovery,hash(codeValue(entered)))))throw denied()
        const time=this.clock()
        const account:Account=saved??{schema:1,handle,id:salt(),password:pass!,recovery:'',created:time,entries:[],revision:0,sessions:[]}
        if(creating&&pass&&code){account.password=pass;account.recovery=hash(codeValue(code));account.sessions=[]}
        const reply=issue(account,time,code)
        if(await this.store.replace(key,cell?.etag??null,await sessionDocument(account)))return reply
      }
      throw retry()
    }
    if(!['logout','delete','sync','rotate'].includes(action))throw new Failure(400,'Unknown account action.')
    const auth=openCookie(cookie)
    if(!auth){
      if(action==='logout')return {body:{ok:true},cookie:''}
      throw ended()
    }
    const request=action==='sync'?validateBatch(payload):undefined
    for(let attempt=0;attempt<4;attempt++){
      const cell=await this.store.read(auth.key)
      if(!cell)throw ended()
      const time=this.clock()
      const prior=await decode(cell.value,auth.key)
      const {a}=check(prior.account,auth.fingerprint,time)
      if(a.id!==payload.account)throw conflict()
      if(action==='delete'||action==='rotate'){
        const pass=value(payload.password)
        if(!pass||pass.length>128)throw denied()
        await this.expensive(()=>authenticate(pass,a))
        if(action==='delete'){
          if(await this.store.erase(auth.key,cell.etag))return {body:{ok:true},cookie:''}
          continue
        }
        const code=newCode()
        a.recovery=hash(codeValue(code))
        a.sessions=[]
        const reply=issue(a,time,code)
        if(await this.store.replace(auth.key,cell.etag,await encode(a)))return reply
        continue
      }
      if(action==='logout'){
        a.sessions=a.sessions.filter(s=>s.expires>time&&!equal(s.fingerprint,auth.fingerprint))
        if(await this.store.replace(auth.key,cell.etag,await encode(a)))return {body:{ok:true},cookie:''}
        continue
      }
      if(!request)throw conflict()
      const {changed,result}=synchronize(a,request)
      if(a.entries.length>35000)throw accountLimit()
      if(!changed||await this.store.replace(auth.key,cell.etag,await encode(a,prior)))return {body:result}
    }
    throw retry()
  }
}
