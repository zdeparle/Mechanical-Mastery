import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'
import {SQLiteStore} from '../../server/sqlite'
import {endpoint} from '../../server/http'
import {sessionLifetime} from '../../server/account'
import {synchronize,validateBatch} from '../../server/sync'
import type {Journal} from '../../server/sync'
import type {Store} from '../../server/store'
import type {Entry} from '../../src/core/records'
import {assemble,chapterPlan,finish,examPlan} from '../../src/core/sheets'
import {transferable,parseArchive} from '../../src/core/records'
import {skills} from '../../src/course/catalog'
import {getItem,grade,slots} from '../../src/bank'
import {makeAttempt} from '../../src/core/shelf'
const local='http://127.0.0.1:5274'
const privateOrigin='https://workshop.example'
const headers={'Content-Type':'application/json','x-workshop-request':'1'}
function fixture(store?:Store){
  let at=Date.now()
  const call=endpoint(store,()=>at)
  const origin=store?.mode==='local'?local:privateOrigin
  const url=origin+'/api/workspace'
  const go=async(cookie='',input?:object,head:Record<string,string>={})=>{
    const r=await call(new Request(url,{method:input?'POST':'GET',headers:{...headers,cookie,origin,...head},...(input?{body:JSON.stringify(input)}:{})}))
    const raw=r.headers.get('set-cookie')??''
    assert.equal(r.headers.get('cache-control'),'private, no-store, max-age=0')
    const data=await r.json()
    return {status:r.status,data,raw,cookie:raw.split(';')[0]}
  }
  return {go,advance:(ms:number)=>{at+=ms}}
}
function note(k='01-01',at=123,text='Observe the belt'):Entry{
  return {key:'note:'+k,at,rev:randomUUID(),value:{id:k,title:'Note',text,route:'/lesson/'+k}}
}
function batch(account:string,changes:Entry[]=[],cursor=0){return {action:'sync',account,changes,cursor}}

test('a local account can recover once, invalidates old sessions and keeps private records isolated',async()=>{
  const db=new SQLiteStore(':memory:')
  const {go,advance}=fixture(db)
  const username='test_'+randomUUID().slice(0,6)
  const pw=randomUUID()
  const req={handle:username,password:pw}
  const alice=await go('',{action:'register',...req})
  assert.equal(alice.status,200)
  assert.match(alice.raw,/HttpOnly; SameSite=Strict/)
  const account=alice.data.user.id
  assert.deepEqual(Object.keys(alice.data.user).sort(),['expires','handle','id'])
  assert(alice.data.code)
  const set=await go(alice.cookie,batch(account,[note()]))
  assert.equal(set.data.acknowledged.length,1)
  assert.equal(set.data.changes.length,0)
  const first=await go(alice.cookie)
  assert.equal(first.data.user.handle,username)
  const other=await go('',{action:'register',handle:'another_'+username,password:randomUUID()})
  assert.notEqual(other.data.user.id,account)
  assert.equal((await go(other.cookie,batch(account))).status,409)
  assert.equal((await go('',batch(account))).status,401)
  assert.equal((await go(other.cookie,batch(other.data.user.id))).data.changes.length,0)
  assert.equal((await go('',{action:'login',...req,password:pw+'wrong'})).status,401)
  const second=await go('',{action:'login',...req})
  assert.equal(second.data.user.id,account)
  assert.notEqual(second.raw,alice.raw)
  assert.equal((await go(second.cookie,batch(account))).data.changes[0].value.text,'Observe the belt')
  assert.equal((await go(second.cookie,{action:'logout',account})).data.ok,true)
  assert.equal((await go(second.cookie,batch(account))).status,401)
  const next=randomUUID()
  const recovery={action:'recover',handle:username,password:next,recovery:alice.data.code}
  const back=await go('',recovery)
  assert.equal(back.data.user.id,account)
  assert.notEqual(back.data.code,alice.data.code)
  assert.equal((await go('',recovery)).status,401)
  assert.equal((await go(alice.cookie,batch(account))).status,401)
  assert.equal((await go(back.cookie,batch(account))).data.changes.length,1)
  assert.equal((await go(back.cookie,{action:'delete',account,password:pw})).status,401)
  const changed=await go(back.cookie,{action:'rotate',account,password:next})
  assert.notEqual(changed.data.code,back.data.code)
  assert.equal((await go(back.cookie,batch(account))).status,401)
  const deleted=await go(changed.cookie,{action:'delete',account,password:next})
  assert.equal(deleted.data.ok,true)
  assert.match(deleted.raw,/Max-Age=0/)
  assert.equal((await go(changed.cookie)).data.user,null)
  assert.equal((await go('',{action:'login',handle:username,password:next})).status,401)
  const fresh=await go('',{action:'register',...req})
  assert.notEqual(fresh.data.user.id,account)
  assert.equal((await go(fresh.cookie,batch(fresh.data.user.id))).data.changes.length,0)
  advance(sessionLifetime*1000+1)
  assert.equal((await go(fresh.cookie,batch(fresh.data.user.id))).status,401)
  db.close()
})
test('two devices resume the exact test and one final submission wins even with concurrent requests',async()=>{
  const db=new SQLiteStore(':memory:')
  const {go}=fixture(db)
  const identity={handle:'beam_tester',password:randomUUID()}
  const a=await go('',{action:'register',...identity})
  const b=await go('',{action:'login',...identity})
  const id=a.data.user.id
  const s=await assemble(chapterPlan('06','A'),[],'race-01')
  s.index=1
  s.questions[0].flag=true
  s.questions[1].answer=['19.5'].join('')
  const e1={key:'sheet:'+s.id,at:s.started,rev:randomUUID(),value:s}
  const pushed=await go(a.cookie,batch(id,[e1]))
  assert.equal(pushed.data.cursor,1)
  const pulled=await go(b.cookie,batch(id))
  const copy=pulled.data.changes[0].value
  assert.deepEqual(copy,s)
  copy.questions[7].answer=['25']
  const left={key:'submit:'+s.id,at:s.started+7000,rev:randomUUID(),value:finish(s,'phone',s.started+7000)}
  const right={key:left.key,at:s.started+6000,rev:randomUUID(),value:finish(copy,'laptop',s.started+6000)}
  const proposals=await Promise.all([go(a.cookie,batch(id,[left,note('01-01')],1)),go(b.cookie,batch(id,[right,note('04-01')],1))])
  assert(proposals.every(p=>p.status===200))
  assert.equal(proposals.filter(p=>p.data.acknowledged.some((v:Entry)=>v.key===left.key)).length,1)
  const merged=await go(b.cookie,batch(id))
  const rows:Entry[]=merged.data.changes
  assert.equal(rows.filter(v=>v.key.startsWith('note:')).length,2)
  const final=rows.filter(v=>v.key===left.key)
  assert.equal(final.length,1)
  const replay=await go(a.cookie,batch(id,[left],merged.data.cursor))
  assert.equal(replay.data.cursor,merged.data.cursor)
  assert.equal((await go(a.cookie,batch(id))).data.changes.find((e:Entry)=>e.key===left.key).rev,final[0].rev)
  db.close()
})
test('service rejects wrong-origin, invalid and over-limit data. Guest operation does not require a store',async()=>{
  const db=new SQLiteStore(':memory:')
  const {go}=fixture(db)
  assert.equal((await fixture().go()).data.mode,'unavailable')
  assert.equal((await go('',{action:'register'},{origin:'https://elsewhere.example'})).status,403)
  assert.equal((await go('',{action:'register'},{'x-workshop-request':''})).status,403)
  assert.equal((await go('',{action:'register'},{'sec-fetch-site':'cross-site'})).status,403)
  assert.equal((await go('',{action:'register'},{'content-type':'text/plain'})).status,415)
  assert.equal((await go('',{action:'register',password:'z'.repeat(1800001)})).status,413)
  assert.equal((await go('',{action:'register',handle:'x',password:'too short'})).status,400)
  const bad=[{...note(),key:'preferences',value:{theme:'unknown'}},{...note(),value:{id:'01-01',title:'Note',route:'//elsewhere.example',text:'...'}},{...note(),key:'submit:fake',value:{rows:[]}}]
  for(const row of bad){
    assert(!transferable(row))
    assert.throws(()=>validateBatch(batch('test',[row])))
    assert.throws(()=>parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries:[row]})))
  }
  db.close()
})
test('private mode sets a host-only secure cookie and avoids a write on polling',async()=>{
  const db=new SQLiteStore(':memory:')
  let writes=0
  const store:Store={mode:'private',read:k=>db.read(k),erase:(k,r)=>db.erase(k,r),replace:(k,r,v)=>{writes++;return db.replace(k,r,v)}}
  const {go}=fixture(store)
  const who=await go('',{action:'register',handle:'camera_study',password:randomUUID()})
  assert.match(who.raw,/^__Host-mm_session=/)
  assert.match(who.raw,/; Secure$/)
  assert.equal(writes,1)
  const user=who.data.user.id
  await go(who.cookie,batch(user))
  assert.equal(writes,1)
  const a=note()
  await go(who.cookie,batch(user,[a]))
  await go(who.cookie,batch(user,[a]))
  assert.equal(writes,2)
  db.close()
})
test('standalone local database reopens with the same schema and version checks',async()=>{
  const root=mkdtempSync(join(tmpdir(),'workshop-check-'))
  try{
    const path=join(root,'test.sqlite')
    const first=new SQLiteStore(path)
    const id='f'.repeat(64)
    await first.replace(id,null,Buffer.from('saved'))
    const initial=await first.read(id)
    first.close()
    const second=new SQLiteStore(path)
    assert.deepEqual(await second.read(id),initial)
    assert(!await second.replace(id,null,Buffer.from('duplicate')))
    assert(!await second.erase(id,'not-the-current-version'))
    assert(await second.erase(id,initial!.etag))
    assert.equal(await second.read(id),null)
    second.close()
  }finally{rmSync(root,{recursive:true,force:true})}
})
test('all 480 saved response formats and both full exam drafts cross the transfer boundary',async()=>{
  for(const s of skills)for(const slot of slots){
    const m=await getItem(s.id,slot)
    const a=makeAttempt('current',m,m.key,grade(m,m.key),'lesson','')
    assert(transferable({key:'answer:'+a.id,value:a,at:a.at,rev:'ref'}),m.id)
  }
  for(const form of ['A','B'] as const){
    const s=await assemble(examPlan(form),[],'process')
    assert(transferable({key:'sheet:'+s.id,value:s,at:s.started,rev:'ref'}))
    const report=finish(s,'timer',s.started+1000)
    assert(transferable({key:'submit:'+s.id,value:report,at:s.started,rev:'ref'}))
  }
})
test('paged pulls resume by version and do not double-count an upload',()=>{
  const db:Journal={id:'abc',revision:0,entries:[]}
  const changes=Array.from({length:700},(_,i)=>note('n-'+i))
  for(let n=0;n<changes.length;n+=200){
    const r=validateBatch(batch('abc',changes.slice(n,n+200)))
    synchronize(db,r)
    assert(!synchronize(db,r).changed)
  }
  let cursor=0,count=0
  while(cursor<db.revision){
    const r=synchronize(db,{account:'abc',changes:[],cursor}).result
    assert(r.cursor>cursor)
    cursor=r.cursor;count+=r.changes.length
  }
  assert.equal(count,700)
})
