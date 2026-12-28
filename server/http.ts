import {createHash} from 'node:crypto'
import type {Store} from './store.js'
import {Accounts,sessionLifetime} from './account.js'
import {Failure} from './sync.js'
import {maxBody,normalize} from '../src/account/protocol.js'

/** A bounded per-instance throttle plus a strict cap on simultaneous hashes.
 * Production uses the edge-provided connection address. No addresses or
 * credentials are written to logs, response bodies or account records. */
class WindowGuard {
  private counters=new Map<string,{n:number,until:number}>()
  apply(key:string,limit:number,duration:number,now:number){
    const data=this.counters.get(key)
    if(!data||data.until<=now){
      if(this.counters.size>=3000)this.counters.delete(this.counters.keys().next().value!)
      this.counters.set(key,{n:1,until:now+duration});return
    }
    if(++data.n>limit)throw new Failure(429,'Too many requests. Wait a few minutes and try again.','limited')
  }
}
function tag(key:string){return createHash('sha256').update(key).digest('base64url').slice(0,24)}
async function payload(req:Request){
  const large=()=>new Failure(413,'This update is too large for a single request.','too-large')
  if(Number(req.headers.get('content-length')??0)>maxBody)throw large()
  if(!req.body)throw new Failure(400,'Missing request.')
  const reader=req.body.getReader()
  let size=0
  const chunks:Uint8Array[]=[]
  try{
    for(;;){
      const {value,done}=await reader.read()
      if(done)break
      size+=value.length
      if(size>maxBody){await reader.cancel();throw large()}
      chunks.push(value)
    }
  }finally{reader.releaseLock()}
  try{
    const x=JSON.parse(Buffer.concat(chunks).toString())
    if(x&&typeof x==='object'&&!Array.isArray(x)&&typeof x.action==='string'&&Object.keys(x).length<12)return x as Record<string,unknown>
  }catch{/* Refuse malformed data without reflecting it. */}
  throw new Failure(400,'The request format is invalid.')
}
export function endpoint(store?:Store,clock=Date.now){
  const guard=new WindowGuard(),service=store?new Accounts(store,clock):null
  const local=store?.mode==='local'
  const name=local?'mm_test_session':'__Host-mm_session'
  return async(req:Request):Promise<Response>=>{
    const headers=new Headers({'Cache-Control':'private, no-store, max-age=0','Vary':'Cookie, Origin','X-Content-Type-Options':'nosniff','Content-Type':'application/json; charset=utf-8'})
    const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{headers,status})
    try{
      if(!['POST','GET'].includes(req.method)){headers.set('Allow','GET, POST');return reply({error:'Method not allowed.'},405)}
      const url=new URL(req.url)
      if(url.search)throw new Failure(400,'Use the workspace endpoint without a query.')
      if(local&&!['127.0.0.1','localhost','[::1]'].includes(url.hostname))throw new Failure(403,'Local workspace only.')
      if(!local&&url.protocol!=='https:')throw new Failure(403,'HTTPS required.')
      if(!service)return req.method==='GET'?reply({mode:'unavailable',user:null}):reply({error:'This site has no private account storage.',code:'offline'},503)
      const cookie=(req.headers.get('cookie')??'').split(';').map(c=>c.trim()).find(c=>c.startsWith(name+'='))?.slice(name.length+1)??''
      const ip=local?'loopback':(req.headers.get('x-vercel-forwarded-for')??req.headers.get('x-real-ip')??'unknown').split(',')[0].trim()
      const source=tag(ip)
      const now=clock()
      guard.apply('all-'+source,local?2000:160,60000,now)
      let result
      if(req.method==='GET')result=await service.status(cookie)
      else{
        const site=req.headers.get('sec-fetch-site')
        if(req.headers.get('origin')!==url.origin||site&&site!=='same-origin'||req.headers.get('x-workshop-request')!=='1')throw new Failure(403,'Send this request from your own workshop tab.','origin')
        if(req.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')throw new Failure(415,'A JSON request is required.')
        const p=await payload(req)
        if(p.action!=='sync'&&p.action!=='logout'){
          guard.apply('identity-'+source,local?120:20,10*60000,now)
          if(typeof p.handle==='string')guard.apply('handle-'+tag(normalize(p.handle)),local?32:10,15*60000,now)
          if(p.action==='register')guard.apply('join-'+source,local?60:5,60*60000,now)
        }
        result=await service.run(p,cookie)
      }
      if(result.cookie!==undefined){
        headers.set('Set-Cookie',name+'='+result.cookie+'; Path=/; Max-Age='+(result.cookie?sessionLifetime:0)+'; HttpOnly; SameSite=Strict'+(local?'':'; Secure'))
      }
      return reply(result.body)
    }catch(e){
      if(e instanceof Failure){
        if(e.status===429)headers.set('Retry-After','600')
        return reply({error:e.message,code:e.code},e.status)
      }
      return reply({error:'The account service couldn’t finish. Work on this device is safe. Try again shortly.',code:'unavailable'},503)
    }
  }
}
